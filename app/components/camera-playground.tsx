"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HandLandmarker as HandLandmarkerType } from "@mediapipe/tasks-vision";
import { track } from "../lib/analytics";
import { Avatar } from "./avatar";
import { Pause, Hand, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrushUnderline, InkRays, TapeAccent } from "./paper-details";
import { isHandGrabbed } from "../lib/hand-grasp";

type Point = { x: number; y: number };
type TrackerState = "idle" | "loading" | "searching" | "tracking";

function nextTarget(avoid?: Point): Point {
  let point = { x: 15 + Math.random() * 70, y: 18 + Math.random() * 64 };
  if (avoid && Math.hypot(point.x - avoid.x, point.y - avoid.y) < 22) {
    point = { x: point.x < 50 ? 78 : 22, y: point.y < 50 ? 76 : 24 };
  }
  return point;
}

const HAND_MODEL = "/models/hand_landmarker.task";
const VISION_WASM =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.0.1/wasm";
const HIT_RADIUS = 13;
const SCORE_STORAGE_KEY = "portfolio-avatar-catches";
const HAND_CONNECTIONS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [5, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [9, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [13, 17],
  [17, 18],
  [18, 19],
  [19, 20],
  [17, 0],
] as const;
const CHASE_TAUNTS = [
  "Catch me if you can!",
  "Too slow!",
  "Over here!",
  "You almost got me!",
  "Not so fast!",
  "Missed me?",
  "I'm over here lah!",
  "You'll have to be quicker!",
  "Nice try!",
  "Can't catch me!",
];
const CAUGHT_TAUNTS = [
  "Okay, you got me!",
  "Wah, give me a chance lah!",
  "I'll get away next time!",
  "Eh, that was close!",
  "Okay okay, rematch!",
  "You got lucky!",
  "I wasn't ready lah!",
];

export function CameraPlayground() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLSpanElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mountedRef = useRef(false);
  const streamRef = useRef<MediaStream | null>(null);
  const handLandmarkerRef = useRef<HandLandmarkerType | null>(null);
  const trackerCpuRef = useRef(false);
  const trackerPromiseRef = useRef<Promise<HandLandmarkerType> | null>(null);
  const trackerGeneration = useRef(0);
  const startingRef = useRef(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const grabArmed = useRef(false);
  const velocityRef = useRef<Point>({ x: -7, y: 4 });
  const tauntTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTauntAt = useRef(0);
  const tauntIndex = useRef(0);
  const [active, setActive] = useState(false);
  const [supported, setSupported] = useState(true);
  const [error, setError] = useState("");
  const [modelReady, setModelReady] = useState(false);
  const [videoAspect, setVideoAspect] = useState<number | null>(null);
  const [trackerState, setTrackerState] = useState<TrackerState>("idle");
  const [handPoints, setHandPoints] = useState<Point[]>([]);
  const [taunt, setTaunt] = useState("");
  const [marker, setMarker] = useState<Point | null>(null);
  const [target, setTarget] = useState<Point>({ x: 76, y: 29 });
  const [grabbed, setGrabbed] = useState(false);
  const [score, setScore] = useState(0);
  const [scoreLoaded, setScoreLoaded] = useState(false);
  const [catchAnimation, setCatchAnimation] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  function prepareTracker(forceCpu = false) {
    if (trackerPromiseRef.current) return trackerPromiseRef.current;
    const generation = trackerGeneration.current;
    const pending = (async () => {
      const { FilesetResolver, HandLandmarker } = await import("@mediapipe/tasks-vision");
      const vision = await FilesetResolver.forVisionTasks(VISION_WASM);
      const create = (delegate: "GPU" | "CPU") => HandLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: HAND_MODEL, delegate },
        runningMode: "VIDEO",
        numHands: 1,
        minHandDetectionConfidence: 0.4,
        minHandPresenceConfidence: 0.4,
        minTrackingConfidence: 0.4,
      });
      let landmarker: HandLandmarkerType;
      if (forceCpu) {
        landmarker = await create("CPU");
        trackerCpuRef.current = true;
      } else {
        try { landmarker = await create("GPU"); trackerCpuRef.current = false; }
        catch { landmarker = await create("CPU"); trackerCpuRef.current = true; }
      }
      if (!mountedRef.current || generation !== trackerGeneration.current) {
        landmarker.close();
        throw new Error("Camera game was closed");
      }
      handLandmarkerRef.current = landmarker;
      return landmarker;
    })();
    trackerPromiseRef.current = pending;
    void pending.catch(() => {
      if (trackerPromiseRef.current === pending) trackerPromiseRef.current = null;
    });
    return pending;
  }

  useEffect(() => {
    mountedRef.current = true;
    try {
      const saved = window.localStorage.getItem(SCORE_STORAGE_KEY);
      if (saved !== null && /^\d+$/.test(saved)) {
        const count = Number(saved);
        if (Number.isSafeInteger(count)) setScore(count);
      }
    } catch {
      /* Storage may be unavailable; the game still works for this session. */
    }
    setScoreLoaded(true);
    setSupported(Boolean(navigator.mediaDevices?.getUserMedia));
    // Warm up near the playground, without requesting camera permission.
    const section = sectionRef.current;
    const observer = section && navigator.mediaDevices && "getUserMedia" in navigator.mediaDevices
      ? new IntersectionObserver((entries, currentObserver) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            void prepareTracker().catch(() => {});
            currentObserver.disconnect();
          }
        }, { rootMargin: "500px" })
      : null;
    if (section) observer?.observe(section);
    return () => {
      observer?.disconnect();
      mountedRef.current = false;
      trackerGeneration.current += 1;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      handLandmarkerRef.current?.close();
      handLandmarkerRef.current = null;
      trackerPromiseRef.current = null;
      void audioContextRef.current?.close();
      if (tauntTimer.current) clearTimeout(tauntTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!scoreLoaded) return;
    try {
      window.localStorage.setItem(SCORE_STORAGE_KEY, String(score));
    } catch {
      /* Keep playing without storage. */
    }
  }, [score, scoreLoaded]);

  useEffect(() => {
    if (!active || !modelReady) return;
    const video = videoRef.current;
    const landmarker = handLandmarkerRef.current;
    if (!video || !landmarker) return;

    let frameId = 0;
    let lastInferenceAt = 0;
    let lastVideoTime = -1;
    let handGrabbed = false;

    const readFrame = (timestamp: number) => {
      if (
        video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
        video.currentTime !== lastVideoTime &&
        timestamp - lastInferenceAt >= 33
      ) {
        let result;
        try {
          result = landmarker.detectForVideo(video, timestamp);
        } catch {
          if (!trackerCpuRef.current) {
            const stream = streamRef.current;
            landmarker.close();
            handLandmarkerRef.current = null;
            trackerPromiseRef.current = null;
            setModelReady(false);
            setTrackerState("loading");
            void prepareTracker(true).then(() => {
              if (mountedRef.current && stream && streamRef.current === stream) {
                setModelReady(true);
                setTrackerState("searching");
              }
            }).catch(() => {
              if (mountedRef.current && stream && streamRef.current === stream) {
                stream.getTracks().forEach((track) => track.stop());
                streamRef.current = null;
                setActive(false);
                setTrackerState("idle");
                setError("The hand tracker stopped. Try again or use another browser.");
              }
            });
          } else {
            landmarker.close();
            handLandmarkerRef.current = null;
            trackerPromiseRef.current = null;
            streamRef.current?.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
            setModelReady(false);
            setActive(false);
            setTrackerState("idle");
            setError("The hand tracker stopped. Try again or use another browser.");
          }
          return;
        }
        const hand = result.landmarks[0];
        const palm = hand && [hand[0], hand[5], hand[9], hand[13], hand[17]];

        if (palm?.every(Boolean)) {
          const stage = video.parentElement;
          const stageAspect =
            stage && stage.clientHeight > 0
              ? stage.clientWidth / stage.clientHeight
              : 1.55;
          const sourceAspect =
            video.videoWidth && video.videoHeight
              ? video.videoWidth / video.videoHeight
              : 4 / 3;
          const visibleWidth = Math.min(1, stageAspect / sourceAspect);
          const visibleHeight = Math.min(1, sourceAspect / stageAspect);
          const midpoint = {
            x: palm.reduce((sum, point) => sum + point.x, 0) / palm.length,
            y: palm.reduce((sum, point) => sum + point.y, 0) / palm.length,
          };
          const project = (point: Point): Point => ({
            x: (1 - (point.x - (1 - visibleWidth) / 2) / visibleWidth) * 100,
            y: ((point.y - (1 - visibleHeight) / 2) / visibleHeight) * 100,
          });
          setMarker(project(midpoint));
          setHandPoints(hand.map(project));
          handGrabbed = isHandGrabbed(hand, handGrabbed, sourceAspect);
          setGrabbed(handGrabbed);
          setTrackerState("tracking");
        } else {
          setMarker(null);
          setHandPoints([]);
          handGrabbed = false;
          grabArmed.current = false;
          setGrabbed(false);
          setTrackerState("searching");
        }

        lastInferenceAt = timestamp;
        lastVideoTime = video.currentTime;
      }
      frameId = requestAnimationFrame(readFrame);
    };

    frameId = requestAnimationFrame(readFrame);
    return () => cancelAnimationFrame(frameId);
  }, [active, modelReady]);

  // Keep the avatar moving at a catchable pace, bouncing within the camera frame.
  useEffect(() => {
    if (!active || !modelReady) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const elapsed = Math.min((now - last) / 1000, 0.15);
      last = now;
      setTarget((current) => {
        const velocity = velocityRef.current;
        const x = current.x + velocity.x * elapsed;
        const y = current.y + velocity.y * elapsed;
        if (x <= 10 || x >= 90) velocity.x *= -1;
        if (y <= 14 || y >= 82) velocity.y *= -1;
        return {
          x: Math.max(10, Math.min(90, x)),
          y: Math.max(14, Math.min(82, y)),
        };
      });
    }, 70);
    return () => window.clearInterval(timer);
  }, [active, modelReady]);

  useEffect(() => {
    if (!active || !marker) return;
    if (!grabbed) {
      grabArmed.current = true;
      return;
    }
    if (!grabArmed.current) return;
    const stage = stageRef.current;
    const targetSize = targetRef.current?.getBoundingClientRect().width;
    const nearTarget = stage && targetSize
      ? Math.hypot((marker.x - target.x) * stage.clientWidth / 100, (marker.y - target.y) * stage.clientHeight / 100) <= targetSize / 2 + 25
      : Math.hypot(marker.x - target.x, marker.y - target.y) <= HIT_RADIUS;
    if (!nearTarget) return;
    grabArmed.current = false;
    showTaunt(CAUGHT_TAUNTS[score % CAUGHT_TAUNTS.length], true);
    playCatchSound();
    track("camera_motion_target_found", { score: String(score + 1) });
    setScore((current) => current + 1);
    setCatchAnimation((current) => current + 1);
    velocityRef.current = {
      x: (Math.random() > 0.5 ? 1 : -1) * 7,
      y: (Math.random() > 0.5 ? 1 : -1) * 4,
    };
    setTarget(nextTarget(marker));
  }, [active, marker, grabbed, score, soundEnabled, target]);

  function showTaunt(message: string, force = false) {
    const now = Date.now();
    if (!force && now - lastTauntAt.current < 2500) return;
    lastTauntAt.current = now;
    setTaunt(message);
    if (tauntTimer.current) clearTimeout(tauntTimer.current);
    tauntTimer.current = setTimeout(() => setTaunt(""), 2400);
  }

  useEffect(() => {
    if (!active || !modelReady || trackerState !== "tracking") return;
    const timer = setInterval(() => {
      showTaunt(CHASE_TAUNTS[tauntIndex.current++ % CHASE_TAUNTS.length]);
    }, 6500);
    return () => clearInterval(timer);
  }, [active, modelReady, trackerState]);

  async function startCamera() {
    if (startingRef.current) return;
    startingRef.current = true;
    setError("");
    const audio =
      audioContextRef.current ??
      (typeof window.AudioContext === "function" ? new AudioContext() : null);
    audioContextRef.current = audio;
    if (audio?.state === "suspended") void audio.resume();
    if (!navigator.mediaDevices?.getUserMedia) {
      setSupported(false);
      startingRef.current = false;
      return;
    }

    let stream: MediaStream | null = null;
    try {
      const tracker = prepareTracker();
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 30 },
        },
        audio: false,
      });
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        if (videoRef.current.videoWidth && videoRef.current.videoHeight) {
          setVideoAspect(videoRef.current.videoWidth / videoRef.current.videoHeight);
        }
      }
      if (!mountedRef.current || streamRef.current !== stream) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      setMarker(null);
      setHandPoints([]);
      setTaunt("");
      lastTauntAt.current = 0;
      setGrabbed(false);
      grabArmed.current = false;
      setTarget(nextTarget());
      setActive(true);
      setModelReady(false);
      setTrackerState("loading");

      const landmarker = await tracker;

      if (streamRef.current !== stream) {
        return;
      }
      handLandmarkerRef.current = landmarker;
      setModelReady(true);
      setTrackerState("searching");
      track("camera_motion_demo_started");
    } catch (cause) {
      stream?.getTracks().forEach((track) => track.stop());
      if (streamRef.current === stream) streamRef.current = null;
      if (!mountedRef.current) return;
      setActive(false);
      setModelReady(false);
      setTrackerState("idle");
      const name = cause instanceof DOMException ? cause.name : "";
      setError(
        name === "NotAllowedError"
          ? "Camera access was blocked. Allow it in your browser settings, then try again."
          : "The hand tracker could not load. Check your connection and try again.",
      );
    } finally {
      startingRef.current = false;
    }
  }

  function playCatchSound() {
    const audio = audioContextRef.current;
    if (!soundEnabled || !audio || audio.state !== "running") return;
    const now = audio.currentTime;
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(620, now);
    oscillator.frequency.exponentialRampToValueAtTime(1040, now + 0.09);
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(0.12, now + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    oscillator.connect(volume);
    volume.connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.21);
  }

  function pauseGame() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setModelReady(false);
    grabArmed.current = false;
    setTrackerState("idle");
    setActive(false);
    setVideoAspect(null);
    setMarker(null);
    setHandPoints([]);
    setTaunt("");
    if (tauntTimer.current) clearTimeout(tauntTimer.current);
    setGrabbed(false);
  }

  const trackerMessage =
    trackerState === "loading"
      ? "Loading the hand tracker…"
      : trackerState === "tracking"
        ? grabbed
          ? grabArmed.current
            ? "Move your closed hand over the avatar"
            : "Open your hand to grab again"
          : "Move your hand over the avatar, then grab!"
        : "Show your open hand to start chasing";

  return (
    <section ref={sectionRef} className="camera-demo" aria-labelledby="camera-demo-title">
      <div className="camera-demo-copy paper-note">
        <span className="camera-copy-mascot" aria-hidden="true">
          <Avatar size={76} />
          <InkRays className="camera-mascot-rays" />
        </span>
        <p className="section-label">
          <span>
            01 / HAND TRACKING
            <BrushUnderline className="camera-label-brush" />
          </span>
        </p>
        <h2 id="camera-demo-title">
          Catch me if
          <br />
          <em>you can!</em>
        </h2>
        <p>
          I'm making a run for it! Move your hand over me and close it to grab
          me. Your camera stays in your browser.
        </p>
        <div className="camera-score-row">
          <p className="camera-score" aria-live="polite">
            CAUGHT{" "}
            <strong
              key={catchAnimation}
              className={catchAnimation ? "camera-score-pop" : ""}
            >
              {String(score).padStart(2, "0")}
            </strong>
          </p>
          <Button
            variant="outline"
            size="icon"
            className="camera-reset"
            type="button"
            aria-label="Reset catch score"
            title="Reset score"
            disabled={score === 0}
            onClick={() => setScore(0)}
          >
            <RotateCcw aria-hidden="true" />
          </Button>
        </div>
        {error && (
          <p className="camera-error" role="alert">
            {error}
          </p>
        )}
        {!supported && (
          <p className="camera-error" role="status">
            This browser does not provide camera access. Try the touch and
            keyboard previews below.
          </p>
        )}
        <span className="camera-hand-doodle" aria-hidden="true">
          <Hand />
          <InkRays />
        </span>
      </div>

      <div className="camera-stage-wrap paper-note">
        <TapeAccent className="camera-tape" />
        <div ref={stageRef} className={`camera-stage${active ? " is-active" : ""}`} style={active && videoAspect ? { "--camera-aspect": String(videoAspect) } as CSSProperties : undefined}>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            onLoadedMetadata={(event) => {
              const video = event.currentTarget;
              if (video.videoWidth && video.videoHeight) setVideoAspect(video.videoWidth / video.videoHeight);
            }}
            aria-label="Local mirrored camera preview"
          />
          <div className="camera-screen-controls">
            {active && (
              <Button
                className="camera-screen-start"
                size="icon"
                type="button"
                aria-label="Pause game"
                title="Pause game"
                onClick={pauseGame}
              >
                <Pause aria-hidden="true" />
              </Button>
            )}
            <Button
              variant="outline"
              size="icon"
              className="camera-screen-sound"
              type="button"
              aria-label={soundEnabled ? "Mute sound" : "Turn sound on"}
              title={soundEnabled ? "Mute sound" : "Turn sound on"}
              aria-pressed={!soundEnabled}
              onClick={() => setSoundEnabled((enabled) => !enabled)}
            >
              {soundEnabled ? (
                <Volume2 aria-hidden="true" />
              ) : (
                <VolumeX aria-hidden="true" />
              )}
            </Button>
          </div>
          {!active && (
            <div className="camera-stage-placeholder">
              <span className="camera-placeholder-avatar" aria-hidden="true">
                <Avatar size={86} />
              </span>
              <span>
                {score > 0 ? "READY FOR ROUND TWO?" : "READY TO PLAY?"}
              </span>
              <strong>
                {score > 0
                  ? "Ready to catch me again?"
                  : "Bet you can't catch me!"}
              </strong>
              <small>
                {score > 0 ? "Your score is saved." : "Ready for a chase?"}
              </small>
              <Button
                className="camera-screen-start camera-center-start"
                type="button"
                onClick={startCamera}
                disabled={!supported}
              >
                {supported
                  ? score > 0
                    ? "Resume game"
                    : "Start game"
                  : "Camera unavailable"}
              </Button>
            </div>
          )}
          {active && (
            <>
              <span
                ref={targetRef}
                className="camera-target"
                style={
                  { left: `${target.x}%`, top: `${target.y}%` } as CSSProperties
                }
                aria-hidden="true"
              >
                <Avatar size={58} eager />
              </span>
              {handPoints.length === 21 && (
                <svg
                  className="camera-hand-skeleton"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {HAND_CONNECTIONS.map(([from, to]) => (
                    <line
                      key={`${from}-${to}`}
                      x1={handPoints[from].x}
                      y1={handPoints[from].y}
                      x2={handPoints[to].x}
                      y2={handPoints[to].y}
                    />
                  ))}
                  {handPoints.map((point, index) => (
                    <circle key={index} cx={point.x} cy={point.y} r="0.5" />
                  ))}
                </svg>
              )}
              {taunt && (
                <span
                  className="camera-taunt"
                  style={{
                    left: `${Math.max(20, Math.min(80, target.x))}%`,
                    top: `${Math.max(13, target.y - 12)}%`,
                  }}
                  aria-hidden="true"
                >
                  {taunt}
                </span>
              )}
              <span
                className="camera-tracker-status"
                role="status"
                aria-live="polite"
              >
                {trackerMessage}
              </span>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
