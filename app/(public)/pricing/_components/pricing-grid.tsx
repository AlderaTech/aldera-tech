import { BadgeDollarSign, Check, Minus } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/shared/motion";
import { DASHBOARD_ROUTES } from "@/lib/routes";
import type { PublicPricingPlan } from "@/lib/public-settings";
import shared from "../../_components/studio.module.css";
import { PricingPlanCard } from "./pricing-plan-card";
import base from "./pricing.module.css";
import styles from "./pricing-plans.module.css";
import { PublicEmptyState } from "../../_components/public-empty-state";

export function PricingGrid({ plans }: { plans: PublicPricingPlan[] }) {
  return (
    <section
      id="pricing-plans"
      className={styles.section}
      aria-labelledby="plans-heading"
    >
      <div className={shared.container}>
        <div className={base.sectionHeading}>
          <div>
            <p className={base.eyebrow}>
              <span aria-hidden="true">01</span>Pilihan paket
            </p>
            <h2 id="plans-heading">
              Investasi sesuai
              <br />
              fase bisnis Anda.
            </h2>
          </div>
          <p className={base.sectionDescription}>
            Bandingkan cakupan setiap paket, lalu pilih titik awal yang paling
            sesuai dengan kebutuhan produk digital Anda.
          </p>
        </div>
        {plans.length === 0 ? (
          <PublicEmptyState
            icon={BadgeDollarSign}
            title="Paket harga belum tersedia"
            description="Hubungi tim kami untuk membahas kebutuhan dan estimasi proyek Anda."
            action={{
              href: DASHBOARD_ROUTES.home,
              label: "Hubungi tim Aldera",
            }}
          />
        ) : (
          <StaggerContainer className={styles.grid}>
            {plans.map((plan, index) => (
              <StaggerItem key={plan.slug} className={styles.gridItem}>
                <PricingPlanCard plan={plan} index={index} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
        {plans.length > 0 && (
          <div className={styles.planNotes}>
            <div className={styles.legend}>
              <span>
                <Check className="size-3.5" aria-hidden="true" />
                Termasuk
              </span>
              <span>
                <Minus className="size-3.5" aria-hidden="true" />
                Tidak termasuk
              </span>
            </div>
            <p>
              Harga mulai. Harga final mengikuti rincian cakupan setelah sesi
              discovery.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
