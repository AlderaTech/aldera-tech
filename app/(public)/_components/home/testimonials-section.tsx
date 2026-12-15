import { prisma } from "@/lib/prisma";
import { safeDb } from "@/lib/safe-db";
import { FadeUp } from "@/components/shared/motion";
import styles from "../studio.module.css";
import {
  TestimonialsCarousel,
  type TestimonialCard,
} from "./testimonials-carousel";
import testimonialStyles from "./testimonials.module.css";

export async function TestimonialsSection() {
  const items = await safeDb<TestimonialCard[]>(async () => {
    return prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
      take: 9,
      select: {
        id: true,
        clientName: true,
        clientRole: true,
        content: true,
        rating: true,
        avatar: true,
      },
    });
  }, []);

  if (items.length === 0) return null;

  return (
    <section className={testimonialStyles.section}>
      <div className={styles.container}>
        <FadeUp className={testimonialStyles.sectionHeader}>
          <div className={testimonialStyles.headingBlock}>
            <p className={testimonialStyles.eyebrow}>
              <span aria-hidden="true">04</span>
              Cerita dari Mitra Kami
            </p>
            <h2 className={testimonialStyles.heading}>
              Apa Kata Mereka <span>Tentang Kami</span>
            </h2>
          </div>
          <p className={testimonialStyles.sectionDescription}>
            Dengar langsung pengalaman founder dan manajer teknologi yang telah
            bermitra dan mempercepat produk digital mereka bersama Aldera Tech.
          </p>
        </FadeUp>

        <TestimonialsCarousel items={items} />
      </div>
    </section>
  );
}
