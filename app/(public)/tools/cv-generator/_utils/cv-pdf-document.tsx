import * as React from "react";
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { CvGeneratorInput } from "@/lib/validations/free-tools";
import { parseBulletLines, parseSkillList } from "./cv-builder";

const styles = StyleSheet.create({
  page: {
    padding: 38,
    fontSize: 9.5,
    fontFamily: "Helvetica",
    color: "#111827",
    lineHeight: 1.42,
  },
  headerClassic: {
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1.5,
    borderColor: "#111827",
  },
  headerModern: {
    marginBottom: 16,
    padding: 14,
    borderRadius: 4,
    backgroundColor: "#102651",
    color: "#FFFFFF",
  },
  nameClassic: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  nameModern: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  headlineClassic: {
    fontSize: 11,
    color: "#374151",
    marginTop: 2,
    fontWeight: "bold",
  },
  headlineModern: {
    fontSize: 11,
    color: "#93C5FD",
    marginTop: 2,
    fontWeight: "bold",
  },
  contactClassic: {
    fontSize: 8.5,
    color: "#4B5563",
    marginTop: 5,
  },
  contactModern: {
    fontSize: 8.5,
    color: "#E5E7EB",
    marginTop: 6,
  },
  section: {
    marginBottom: 12,
  },
  sectionTitleClassic: {
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    color: "#111827",
    borderBottomWidth: 0.75,
    borderColor: "#D1D5DB",
    paddingBottom: 3,
    marginBottom: 6,
  },
  sectionTitleModern: {
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    color: "#245FE5",
    borderBottomWidth: 1,
    borderColor: "#DCE5F2",
    paddingBottom: 3,
    marginBottom: 6,
  },
  itemBlock: {
    marginBottom: 8,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 8,
  },
  itemTitle: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#111827",
  },
  itemPeriod: {
    fontSize: 8.5,
    color: "#4B5563",
  },
  itemSub: {
    fontSize: 9,
    color: "#374151",
    marginBottom: 3,
  },
  bulletRow: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 2,
    paddingLeft: 4,
  },
  bulletDot: {
    width: 6,
    fontSize: 9,
    color: "#374151",
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    color: "#1F2937",
  },
  bodyText: {
    fontSize: 9,
    color: "#1F2937",
  },
});

export function CvPdfDocument({ data }: { data: CvGeneratorInput }) {
  const isModern = data.template === "modern_navy";
  const skills = parseSkillList(data.skillsText);
  const contactParts = [
    data.email,
    data.phone,
    data.location,
    data.website,
  ].filter(Boolean);
  const sectionTitleStyle = isModern
    ? styles.sectionTitleModern
    : styles.sectionTitleClassic;

  return (
    <Document title={`CV - ${data.fullName}`}>
      <Page size="A4" style={styles.page}>
        <View style={isModern ? styles.headerModern : styles.headerClassic}>
          <Text style={isModern ? styles.nameModern : styles.nameClassic}>
            {data.fullName}
          </Text>
          {data.headline ? (
            <Text
              style={isModern ? styles.headlineModern : styles.headlineClassic}
            >
              {data.headline}
            </Text>
          ) : null}
          {contactParts.length > 0 ? (
            <Text
              style={isModern ? styles.contactModern : styles.contactClassic}
            >
              {contactParts.join("  |  ")}
            </Text>
          ) : null}
        </View>

        {data.summary ? (
          <View style={styles.section}>
            <Text style={sectionTitleStyle}>Ringkasan Profesional</Text>
            <Text style={styles.bodyText}>{data.summary}</Text>
          </View>
        ) : null}

        {data.experiences.some((e) => e.role || e.company) ? (
          <View style={styles.section}>
            <Text style={sectionTitleStyle}>Pengalaman Kerja</Text>
            {data.experiences
              .filter((e) => e.role || e.company)
              .map((exp) => {
                const bullets = parseBulletLines(exp.highlights);
                return (
                  <View key={exp.id} style={styles.itemBlock}>
                    <View style={styles.rowBetween}>
                      <Text style={styles.itemTitle}>{exp.role || "-"}</Text>
                      {exp.period ? (
                        <Text style={styles.itemPeriod}>{exp.period}</Text>
                      ) : null}
                    </View>
                    <Text style={styles.itemSub}>
                      {[exp.company, exp.location].filter(Boolean).join(" · ")}
                    </Text>
                    {bullets.map((line, idx) => (
                      <View key={`${exp.id}-b-${idx}`} style={styles.bulletRow}>
                        <Text style={styles.bulletDot}>•</Text>
                        <Text style={styles.bulletText}>{line}</Text>
                      </View>
                    ))}
                  </View>
                );
              })}
          </View>
        ) : null}

        {data.educations.some((e) => e.institution || e.degree) ? (
          <View style={styles.section}>
            <Text style={sectionTitleStyle}>Pendidikan</Text>
            {data.educations
              .filter((e) => e.institution || e.degree)
              .map((edu) => (
                <View key={edu.id} style={styles.itemBlock}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.itemTitle}>
                      {edu.institution || "-"}
                    </Text>
                    {edu.period ? (
                      <Text style={styles.itemPeriod}>{edu.period}</Text>
                    ) : null}
                  </View>
                  <Text style={styles.itemSub}>
                    {[edu.degree, edu.note].filter(Boolean).join(" · ")}
                  </Text>
                </View>
              ))}
          </View>
        ) : null}

        {skills.length > 0 ? (
          <View style={styles.section}>
            <Text style={sectionTitleStyle}>Keahlian</Text>
            <Text style={styles.bodyText}>{skills.join(" • ")}</Text>
          </View>
        ) : null}

        {data.languagesText.trim() ? (
          <View style={styles.section}>
            <Text style={sectionTitleStyle}>Bahasa & Sertifikasi</Text>
            <Text style={styles.bodyText}>{data.languagesText.trim()}</Text>
          </View>
        ) : null}
      </Page>
    </Document>
  );
}
