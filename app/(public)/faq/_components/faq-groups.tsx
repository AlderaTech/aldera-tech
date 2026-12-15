import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FadeUp } from "@/components/shared/motion";
import { CircleHelp } from "lucide-react";
import { DASHBOARD_ROUTES } from "@/lib/routes";
import { PublicEmptyState } from "../../_components/public-empty-state";
import type { FaqGroup } from "../_constants/faq-groups";

type FaqGroupsProps = {
  groups: FaqGroup[];
};

export function FaqGroups({ groups }: FaqGroupsProps) {
  const availableGroups = groups.filter((group) => group.items.length > 0);

  return (
    <section className="editorial-surface">
      <div className="public-container-px mx-auto max-w-screen-md space-y-10 py-14 sm:py-20">
        {availableGroups.length === 0 ? (
          <PublicEmptyState
            icon={CircleHelp}
            title="Jawaban belum tersedia"
            description="Hubungi tim kami dan kami akan membantu menjawab pertanyaan Anda."
            action={{
              href: DASHBOARD_ROUTES.home,
              label: "Hubungi tim Aldera",
            }}
          />
        ) : (
          availableGroups.map((group, groupIndex) => (
            <FadeUp key={group.title} delay={groupIndex * 0.05}>
              <h2 className="mb-4 text-2xl font-bold">{group.title}</h2>
              <div className="editorial-card rounded-xl px-6">
                <Accordion type="single" collapsible>
                  {group.items.map((item, itemIndex) => (
                    <AccordionItem
                      value={`${groupIndex}-${itemIndex}`}
                      key={item.q}
                    >
                      <AccordionTrigger>{item.q}</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-black/60">{item.a}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </FadeUp>
          ))
        )}
      </div>
    </section>
  );
}
