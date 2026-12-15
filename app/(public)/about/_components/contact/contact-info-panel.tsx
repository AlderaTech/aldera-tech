import { ArrowUpRight, Clock3 } from "lucide-react";
import type { ContactInfoItem } from "./contact-links";
import styles from "./contact.module.css";

export function ContactInfoPanel({
  contactInfo,
  operatingHours,
  responseTime,
}: {
  contactInfo: ContactInfoItem[];
  operatingHours: string;
  responseTime: string;
}) {
  return (
    <div id="kanal-kontak" className={styles.infoPanel}>
      <div className={styles.infoIntro}>
        <p className={styles.eyebrow}>
          <span aria-hidden="true" /> Pilih cara terhubung
        </p>
        <h2>Ada ide? Kami siap mendengar.</h2>
      </div>

      <div className={styles.contactList} aria-label="Saluran kontak">
        {contactInfo.map((item) => {
          const content = (
            <>
              <span className={styles.contactIcon} aria-hidden="true">
                <item.icon />
              </span>
              <span className={styles.contactCopy}>
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </span>
              {item.href && !item.actions?.length && (
                <ArrowUpRight
                  className={styles.contactArrow}
                  aria-hidden="true"
                />
              )}
              {item.actions && item.actions.length > 0 && (
                <span className={styles.contactActions}>
                  {item.actions.map((action) => {
                    const Icon = action.icon;
                    const isExternal = action.href.startsWith("http");

                    return (
                      <a
                        key={action.label}
                        href={action.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        aria-label={`${action.label}: ${item.value}`}
                        title={action.label}
                        className={styles.contactAction}
                      >
                        <Icon aria-hidden="true" />
                      </a>
                    );
                  })}
                </span>
              )}
            </>
          );

          return item.actions?.length ? (
            <div key={item.label} className={styles.contactItem}>
              {content}
            </div>
          ) : item.href ? (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={
                item.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className={styles.contactItem}
            >
              {content}
            </a>
          ) : (
            <div key={item.label} className={styles.contactItem}>
              {content}
            </div>
          );
        })}
      </div>

      <div className={styles.hoursCard}>
        <span className={styles.hoursIcon} aria-hidden="true">
          <Clock3 />
        </span>
        <div>
          <h3>Jam operasional</h3>
          <p>{operatingHours || "Hubungi kami untuk jadwal terbaru."}</p>
          <small>Respon awal: {responseTime}</small>
        </div>
      </div>
    </div>
  );
}
