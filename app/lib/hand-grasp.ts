type Landmark = { x: number; y: number };

/** Compare fingertip distance with palm length so the gesture works at different distances. */
export function isHandPinched(landmarks: readonly Landmark[], wasPinched: boolean, aspect: number): boolean {
  const [wrist, thumb, index, palm] = [landmarks[0], landmarks[4], landmarks[8], landmarks[9]];
  if (!wrist || !thumb || !index || !palm) return false;
  const distance = (a: Landmark, b: Landmark) => Math.hypot((a.x - b.x) * aspect, a.y - b.y);
  const palmSize = distance(wrist, palm);
  if (palmSize < 0.015) return false;
  return distance(thumb, index) / palmSize < (wasPinched ? 0.7 : 0.45);
}

/** Detect a closed hand from curled fingers, independent of its orientation and size. */
export function isHandGrabbed(landmarks: readonly Landmark[], wasGrabbed: boolean, aspect: number): boolean {
  const wrist = landmarks[0];
  if (!wrist) return false;
  const distance = (a: Landmark, b: Landmark) => Math.hypot((a.x - b.x) * aspect, a.y - b.y);
  const fingers = [[8, 6], [12, 10], [16, 14], [20, 18]];
  let curled = 0;
  for (const [tipIndex, jointIndex] of fingers) {
    const tip = landmarks[tipIndex];
    const joint = landmarks[jointIndex];
    if (!tip || !joint) return false;
    const jointDistance = distance(wrist, joint);
    if (jointDistance < 0.015) return false;
    if (distance(wrist, tip) < jointDistance * (wasGrabbed ? 1.3 : 1.15)) curled++;
  }
  return curled >= 3;
}
