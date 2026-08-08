import { motion, MotionValue, useTransform } from "motion/react";

type Props = { mouseX: MotionValue<number>; mouseY: MotionValue<number> };

const IMAGES = [
  { src: "https://images.unsplash.com/photo-1518527989017-5baca7a58d3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600", alt: "Cargo ship", style: { top: "8%", left: "3%", width: 200, rotate: -4 }, depthX: 0.08, depthY: 0.05, delay: 0.2, animY: [-6, 6] as [number, number] },
  { src: "https://images.unsplash.com/photo-1761307234324-0c9eadb951de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600", alt: "Port at dusk", style: { top: "15%", right: "2%", width: 220, rotate: 5 }, depthX: 0.12, depthY: 0.08, delay: 0.5, animY: [4, -8] as [number, number] },
  { src: "https://images.unsplash.com/photo-1590497008432-598f04441de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600", alt: "City night", style: { bottom: "22%", left: "1%", width: 180, rotate: 3 }, depthX: 0.06, depthY: 0.1, delay: 0.8, animY: [-5, 7] as [number, number] },
  { src: "https://images.unsplash.com/photo-1706074793638-da28b90ea8ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600", alt: "Conference room", style: { bottom: "15%", right: "3%", width: 210, rotate: -6 }, depthX: 0.1, depthY: 0.06, delay: 1.0, animY: [7, -5] as [number, number] },
  { src: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600", alt: "Analytics", style: { top: "55%", left: "0%", width: 160, rotate: 2 }, depthX: 0.14, depthY: 0.09, delay: 0.6, animY: [-4, 6] as [number, number] },
];

export default function FloatingImages({ mouseX, mouseY }: Props) {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] hidden lg:block">
      {IMAGES.map((img, i) => <FloatingImage key={i} img={img} mouseX={mouseX} mouseY={mouseY} />)}
    </div>
  );
}

type ImgProps = { img: typeof IMAGES[0]; mouseX: MotionValue<number>; mouseY: MotionValue<number> };

function FloatingImage({ img, mouseX, mouseY }: ImgProps) {
  const dx = useTransform(mouseX, [-300, 300], [-300 * img.depthX, 300 * img.depthX]);
  const dy = useTransform(mouseY, [-300, 300], [-300 * img.depthY, 300 * img.depthY]);
  return (
    <motion.div className="absolute" style={{ top: img.style.top, left: img.style.left, right: img.style.right, bottom: img.style.bottom, width: img.style.width, x: dx, y: dy }} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5, delay: img.delay + 1.8, ease: "easeOut" }}>
      <motion.div animate={{ y: img.animY, rotate: [img.style.rotate, img.style.rotate + 1, img.style.rotate] }} transition={{ duration: 7 + Math.random() * 3, repeat: Infinity, ease: "easeInOut", delay: img.delay }} style={{ rotate: img.style.rotate }}>
        <div className="overflow-hidden" style={{ boxShadow: "0 20px 60px oklch(0 0 0 / 0.6), 0 4px 20px oklch(0 0 0 / 0.4)" }}>
          <img src={img.src} alt={img.alt} className="w-full h-auto object-cover grayscale opacity-40" style={{ aspectRatio: "4/3" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.06_0.005_240_/_0.5)] to-transparent" />
        </div>
      </motion.div>
    </motion.div>
  );
}
