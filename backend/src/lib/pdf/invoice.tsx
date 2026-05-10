import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica' },
  header: { marginBottom: 20, borderBottom: 1, paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 12, color: '#666', marginTop: 5 },
  section: { marginTop: 20 },
  table: { display: 'flex', flexDirection: 'column', marginTop: 10 },
  tableRow: { flexDirection: 'row', borderBottom: 1, borderBottomColor: '#eee', paddingVertical: 5 },
  tableHeader: { fontWeight: 'bold', backgroundColor: '#f9f9f9' },
  col1: { width: '40%' },
  col2: { width: '20%', textAlign: 'center' },
  col3: { width: '20%', textAlign: 'right' },
  col4: { width: '20%', textAlign: 'right' },
  totals: { marginTop: 20, borderTop: 1, paddingTop: 10, alignSelf: 'flex-end', width: '40%' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  grandTotal: { fontWeight: 'bold', fontSize: 14, marginTop: 5 },
});

export const InvoiceDocument = ({ data }: { data: any }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Traveloop Invoice</Text>
        <Text style={styles.subtitle}>Trip: {data.trip.name}</Text>
        <Text style={styles.subtitle}>Traveler: {data.traveler.name}</Text>
        <Text style={styles.subtitle}>Date: {new Date(data.generated_at).toLocaleDateString()}</Text>
      </View>

      <View style={styles.section}>
        <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 10 }}>Line Items</Text>
        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={styles.col1}>Description</Text>
            <Text style={styles.col2}>Qty</Text>
            <Text style={styles.col3}>Unit Cost</Text>
            <Text style={styles.col4}>Amount</Text>
          </View>
          {data.line_items.map((item: any, i: number) => (
            <View key={i} style={styles.tableRow}>
              <Text style={styles.col1}>{item.description || item.category}</Text>
              <Text style={styles.col2}>{item.qty}</Text>
              <Text style={styles.col3}>${Number(item.unit_cost).toFixed(2)}</Text>
              <Text style={styles.col4}>${Number(item.amount).toFixed(2)}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.totals}>
        <View style={styles.totalRow}>
          <Text>Subtotal:</Text>
          <Text>${data.subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text>Tax (5%):</Text>
          <Text>${data.tax.toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text>Discount:</Text>
          <Text>-${data.discount.toFixed(2)}</Text>
        </View>
        <View style={[styles.totalRow, styles.grandTotal]}>
          <Text>Grand Total:</Text>
          <Text>${data.grand_total.toFixed(2)}</Text>
        </View>
      </View>

      <View style={{ marginTop: 40, fontSize: 10, color: '#999', textAlign: 'center' }}>
        <Text>Thank you for traveling with Traveloop!</Text>
        <Text>Invoice ID: {data.invoice_id}</Text>
      </View>
    </Page>
  </Document>
);
