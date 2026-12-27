import * as React from "react";
import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import type { FreeInvoiceInput } from "@/lib/validations/free-tools";
import {
  formatIdr,
  formatInvoiceDate,
  type FreeInvoiceTotals,
} from "./invoice-builder";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#102651",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderColor: "#DCE5F2",
  },
  senderBlock: { maxWidth: "56%" },
  logo: {
    width: 48,
    height: 48,
    objectFit: "contain",
    marginBottom: 8,
  },
  senderName: { fontSize: 15, fontWeight: "bold", color: "#102651" },
  mutedText: { fontSize: 9, color: "#465872", marginTop: 2 },
  docBlock: { alignItems: "flex-end", maxWidth: "40%" },
  docTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#245FE5",
    letterSpacing: 0.6,
  },
  docMeta: { fontSize: 9, color: "#465872", marginTop: 4 },
  clientSection: {
    marginBottom: 20,
    padding: 12,
    borderRadius: 6,
    backgroundColor: "#F5F8FD",
  },
  sectionLabel: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#245FE5",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  clientName: { fontSize: 12, fontWeight: "bold", color: "#102651" },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#102651",
    color: "#FFFFFF",
    paddingVertical: 8,
    paddingHorizontal: 10,
    fontSize: 9,
    fontWeight: "bold",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderColor: "#E5ECF6",
  },
  colDesc: { flex: 4, paddingRight: 8 },
  colQty: { flex: 1, textAlign: "right", paddingRight: 8 },
  colPrice: { flex: 2, textAlign: "right", paddingRight: 8 },
  colTotal: { flex: 2, textAlign: "right" },
  totalsWrap: {
    marginTop: 14,
    alignItems: "flex-end",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 230,
    paddingVertical: 3,
  },
  grandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 230,
    marginTop: 6,
    paddingTop: 8,
    borderTopWidth: 1.5,
    borderColor: "#102651",
    fontSize: 12,
    fontWeight: "bold",
  },
  footerGrid: {
    marginTop: 26,
    paddingTop: 14,
    borderTopWidth: 1,
    borderColor: "#DCE5F2",
    gap: 10,
  },
  boxTitle: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#102651",
    marginBottom: 3,
  },
  boxText: { fontSize: 9, color: "#465872", lineHeight: 1.45 },
});

export function FreeInvoicePdfDocument({
  data,
  totals,
  logoDataUrl,
}: {
  data: FreeInvoiceInput;
  totals: FreeInvoiceTotals;
  logoDataUrl: string | null;
}) {
  return (
    <Document title={`${data.docType} ${data.number}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.senderBlock}>
            {logoDataUrl ? (
              // eslint-disable-next-line jsx-a11y/alt-text
              <Image src={logoDataUrl} style={styles.logo} />
            ) : null}
            <Text style={styles.senderName}>{data.senderName}</Text>
            {data.senderAddress ? (
              <Text style={styles.mutedText}>{data.senderAddress}</Text>
            ) : null}
            {data.senderEmail ? (
              <Text style={styles.mutedText}>{data.senderEmail}</Text>
            ) : null}
            {data.senderPhone ? (
              <Text style={styles.mutedText}>{data.senderPhone}</Text>
            ) : null}
          </View>

          <View style={styles.docBlock}>
            <Text style={styles.docTitle}>{data.docType}</Text>
            <Text style={styles.docMeta}>No: {data.number}</Text>
            <Text style={styles.docMeta}>
              Tanggal: {formatInvoiceDate(data.issueDate)}
            </Text>
            {data.docType === "INVOICE" && data.dueDate ? (
              <Text style={styles.docMeta}>
                Jatuh Tempo: {formatInvoiceDate(data.dueDate)}
              </Text>
            ) : null}
          </View>
        </View>

        <View style={styles.clientSection}>
          <Text style={styles.sectionLabel}>
            {data.docType === "KWITANSI"
              ? "Telah Diterima Dari"
              : "Ditagihkan Kepada"}
          </Text>
          <Text style={styles.clientName}>{data.clientName}</Text>
          {data.clientAddress ? (
            <Text style={styles.mutedText}>{data.clientAddress}</Text>
          ) : null}
          {data.clientEmail ? (
            <Text style={styles.mutedText}>{data.clientEmail}</Text>
          ) : null}
          {data.clientPhone ? (
            <Text style={styles.mutedText}>{data.clientPhone}</Text>
          ) : null}
        </View>

        <View style={styles.tableHeader}>
          <Text style={styles.colDesc}>Deskripsi</Text>
          <Text style={styles.colQty}>Qty</Text>
          <Text style={styles.colPrice}>Harga Satuan</Text>
          <Text style={styles.colTotal}>Subtotal</Text>
        </View>

        {totals.items.map((item) => (
          <View key={item.id} style={styles.tableRow}>
            <Text style={styles.colDesc}>{item.description}</Text>
            <Text style={styles.colQty}>{item.quantity}</Text>
            <Text style={styles.colPrice}>{formatIdr(item.unitPrice)}</Text>
            <Text style={styles.colTotal}>{formatIdr(item.lineTotal)}</Text>
          </View>
        ))}

        <View style={styles.totalsWrap}>
          <View style={styles.totalRow}>
            <Text style={styles.mutedText}>Subtotal</Text>
            <Text>{formatIdr(totals.subtotal)}</Text>
          </View>
          {totals.discountAmount > 0 ? (
            <View style={styles.totalRow}>
              <Text style={styles.mutedText}>
                Diskon ({data.discountPercent}%)
              </Text>
              <Text>-{formatIdr(totals.discountAmount)}</Text>
            </View>
          ) : null}
          {totals.taxAmount > 0 ? (
            <View style={styles.totalRow}>
              <Text style={styles.mutedText}>PPN ({data.taxPercent}%)</Text>
              <Text>{formatIdr(totals.taxAmount)}</Text>
            </View>
          ) : null}
          <View style={styles.grandRow}>
            <Text>Total Tagihan</Text>
            <Text>{formatIdr(totals.grandTotal)}</Text>
          </View>
        </View>

        {(data.paymentInfo || data.notes) && (
          <View style={styles.footerGrid}>
            {data.paymentInfo ? (
              <View>
                <Text style={styles.boxTitle}>Informasi Pembayaran</Text>
                <Text style={styles.boxText}>{data.paymentInfo}</Text>
              </View>
            ) : null}
            {data.notes ? (
              <View>
                <Text style={styles.boxTitle}>Catatan</Text>
                <Text style={styles.boxText}>{data.notes}</Text>
              </View>
            ) : null}
          </View>
        )}
      </Page>
    </Document>
  );
}
