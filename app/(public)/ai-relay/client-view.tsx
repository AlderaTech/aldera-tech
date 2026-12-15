"use client";

import { Suspense } from "react";
import { RelayPauseCard } from "@/components/ai-relay/relay-pause-card";
import type { ModelCatalogItem } from "@/lib/ai-relay-utils";
import { useRelayShowcase } from "./_hooks/use-relay-showcase";
import { RelayHero } from "./_components/relay-hero";
import { RelayCatalog } from "./_components/relay-catalog";
import { RelayQuickstart } from "./_components/relay-quickstart";
import { RelaySimulator } from "./_components/relay-simulator";
import { RelayCta } from "./_components/relay-cta";
import shared from "../_components/studio.module.css";
import styles from "./_components/relay.module.css";

interface RelayPublicProps {
  initialCatalog: ModelCatalogItem[];
  routerEnabled: boolean;
}

function AiRelayPublicContent({
  initialCatalog,
  routerEnabled,
}: RelayPublicProps) {
  if (!routerEnabled) {
    return (
      <div className={styles.page}>
        <div className={styles.section}>
          <div className={shared.container}>
            <RelayPauseCard view="public" />
          </div>
        </div>
      </div>
    );
  }

  return <AiRelayPublicExperience initialCatalog={initialCatalog} />;
}

function AiRelayPublicExperience({
  initialCatalog,
}: {
  initialCatalog: ModelCatalogItem[];
}) {
  const state = useRelayShowcase(initialCatalog);

  return (
    <div className={styles.page}>
      <RelayHero models={initialCatalog} />
      <RelayCatalog state={state} routerEnabled />
      <RelayQuickstart models={initialCatalog} state={state} />
      <RelaySimulator models={initialCatalog} state={state} />
      <RelayCta />
    </div>
  );
}

export function AiRelayPublicClientView(props: RelayPublicProps) {
  return (
    <Suspense fallback={null}>
      <AiRelayPublicContent {...props} />
    </Suspense>
  );
}
