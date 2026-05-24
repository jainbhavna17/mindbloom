import { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import { FaceMesh } from '@mediapipe/face_mesh';
import { drawConnectors } from '@mediapipe/drawing_utils';
import { FACEMESH_TESSELATION, FACEMESH_RIGHT_EYE, FACEMESH_RIGHT_EYEBROW, FACEMESH_LEFT_EYE, FACEMESH_LEFT_EYEBROW, FACEMESH_FACE_OVAL, FACEMESH_LIPS } from '@mediapipe/face_mesh';
import { Loader2 } from "lucide-react";

interface WebcamFaceMeshProps {
    onMetricsUpdate?: (metrics: { attention: number; emotion: string; focus: number }) => void;
    width?: number;
    height?: number;
}

export function WebcamFaceMesh({ onMetricsUpdate, width = 320, height = 240 }: WebcamFaceMeshProps) {
    const webcamRef = useRef<Webcam>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [cameraReady, setCameraReady] = useState(false);
    const [statusMessage, setStatusMessage] = useState("Starting camera...");
    const [cameraError, setCameraError] = useState<string | null>(null);
    const requestRef = useRef<number>();



    useEffect(() => {
        let faceMesh: FaceMesh | null = null;
        let isActive = true;
        let lastMetricUpdate = 0;

        const initFaceMesh = async () => {
            try {
                faceMesh = new FaceMesh({
                    locateFile: (file) => {
                        return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
                    },
                });

                faceMesh.setOptions({
                    maxNumFaces: 1,
                    refineLandmarks: true,
                    minDetectionConfidence: 0.5,
                    minTrackingConfidence: 0.5,
                });

                if (isActive) {
                    faceMesh.onResults((results) => {
                        if (!isActive) return;
                        setIsLoading(false);

                        // Draw on canvas
                        const canvasCtx = canvasRef.current?.getContext('2d');
                        if (canvasCtx && canvasRef.current) {
                            canvasCtx.save();
                            canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

                            if (results.multiFaceLandmarks?.length) {
                                setStatusMessage("Face detected");
                                for (const landmarks of results.multiFaceLandmarks) {
                                    drawConnectors(canvasCtx, landmarks, FACEMESH_TESSELATION, { color: '#C0C0C070', lineWidth: 1 });
                                    drawConnectors(canvasCtx, landmarks, FACEMESH_RIGHT_EYE, { color: '#FF3030' });
                                    drawConnectors(canvasCtx, landmarks, FACEMESH_RIGHT_EYEBROW, { color: '#FF3030' });
                                    drawConnectors(canvasCtx, landmarks, FACEMESH_LEFT_EYE, { color: '#30FF30' });
                                    drawConnectors(canvasCtx, landmarks, FACEMESH_LEFT_EYEBROW, { color: '#30FF30' });
                                    drawConnectors(canvasCtx, landmarks, FACEMESH_FACE_OVAL, { color: '#E0E0E0' });
                                    drawConnectors(canvasCtx, landmarks, FACEMESH_LIPS, { color: '#E0E0E0' });

                                    // Throttle metrics update to prevent crash (update every 500ms)
                                    const now = Date.now();
                                    if (now - lastMetricUpdate > 500) {
                                        lastMetricUpdate = now;

                                        // 1. Attention (Head Pose Approximation)
                                        const nose = landmarks[1];
                                        const leftCheek = landmarks[234];
                                        const rightCheek = landmarks[454];
                                        const dLeft = Math.abs(nose.x - leftCheek.x);
                                        const dRight = Math.abs(nose.x - rightCheek.x);
                                        const ratio = dLeft / (dRight + 0.001);

                                        let attentionScore = 100;
                                        if (ratio < 0.5 || ratio > 2.0) attentionScore = 40;
                                        else if (ratio < 0.7 || ratio > 1.4) attentionScore = 70;

                                        // 2. SIMPLIFIED EMOTION -> FOCUSED/UNFOCUSED
                                        let emotion = "unfocused";
                                        if (attentionScore > 60) {
                                            emotion = "focused";
                                        }

                                        // 3. Focus (Simulated)
                                        const focusScore = attentionScore > 80
                                            ? 80 + Math.random() * 20
                                            : 40 + Math.random() * 30;

                                        onMetricsUpdate?.({
                                            attention: attentionScore,
                                            emotion: emotion,
                                            focus: focusScore
                                        });
                                    }
                                }
                            } else if (cameraReady) {
                                setStatusMessage("No face detected");
                                onMetricsUpdate?.({
                                    attention: 35,
                                    emotion: "unfocused",
                                    focus: 30
                                });
                            }
                            canvasCtx.restore();
                        }
                    });
                }
            } catch (error) {
                setCameraError("Unable to initialize face mesh");
                setStatusMessage("Face mesh unavailable");
                setIsLoading(false);
            }
        };

        initFaceMesh();

        const capture = async () => {
            if (!isActive) return;

            if (
                typeof webcamRef.current !== "undefined" &&
                webcamRef.current !== null &&
                webcamRef.current.video?.readyState === 4 &&
                faceMesh
            ) {
                const video = webcamRef.current.video;
                const videoWidth = video.videoWidth;
                const videoHeight = video.videoHeight;

                if (canvasRef.current && (canvasRef.current.width !== videoWidth || canvasRef.current.height !== videoHeight)) {
                    canvasRef.current.width = videoWidth;
                    canvasRef.current.height = videoHeight;
                }

                try {
                    await faceMesh.send({ image: video });
                } catch (error) {
                    console.error("FaceMesh send error", error);
                    if (isActive) {
                        setStatusMessage("Processing paused");
                    }
                }
            }
            requestRef.current = requestAnimationFrame(capture);
        };

        capture();

        return () => {
            isActive = false;
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            faceMesh?.close();
        }
    }, [onMetricsUpdate]);

    return (
        <div className="relative rounded-xl overflow-hidden shadow-2xl border-2 border-primary/50 bg-black w-full h-full">
            {(isLoading || cameraError) && (
                <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/50 backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-2 text-white text-center px-3">
                        {isLoading && <Loader2 className="h-8 w-8 animate-spin text-primary" />}
                        <span className="text-xs">{cameraError ?? statusMessage}</span>
                    </div>
                </div>
            )}
            <Webcam
                ref={webcamRef}
                audio={false}
                width={width}
                height={height}
                screenshotFormat="image/jpeg"
                videoConstraints={{
                    width: width,
                    height: height,
                    facingMode: "user"
                }}
                onUserMedia={() => {
                    setCameraReady(true);
                    setIsLoading(false);
                    setCameraError(null);
                    setStatusMessage("Camera ready");
                }}
                onUserMediaError={() => {
                    setCameraReady(false);
                    setIsLoading(false);
                    setCameraError("Camera access blocked");
                    setStatusMessage("Allow camera access to enable face tracking");
                }}
                className="absolute inset-0 object-cover w-full h-full transform scale-x-[-1]"
            />
            <canvas
                ref={canvasRef}
                className="absolute inset-0 z-10 w-full h-full transform scale-x-[-1]"
            />
            <div className="absolute top-2 left-2 z-20 rounded bg-black/60 px-2 py-1 text-[10px] text-white">
                {cameraError ?? statusMessage}
            </div>
        </div>
    );
}
