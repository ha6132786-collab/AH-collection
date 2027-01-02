interface ReportData {
  stats: { totalSales: number; totalOrders: number; totalProducts: number; totalCustomers: number };
  pendingCount: number;
  recentOrders: any[];
}

export async function downloadReport({ stats, pendingCount, recentOrders }: ReportData) {
  const { Workbook } = await import("exceljs");
  const workbook = new Workbook();
  const sheet = workbook.addWorksheet("Admin Report");
  sheet.columns = [{ width: 24 }, { width: 30 }, { width: 18 }, { width: 16 }, { width: 18 }];

  // Black background wali heading row
  const header = (values: string[]) => {
    const row = sheet.addRow(values);
    row.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF000000" } };
    });
  };

  sheet.addRow(["AH Collection - Admin Report"]).font = { bold: true, size: 16 };
  sheet.addRow(["Generated at", new Date().toLocaleString("en-GB")]);
  sheet.addRow([]);

  header(["Metric", "Value"]);
  const summary: [string, number][] = [
    ["Total sales (Rs)", stats.totalSales],
    ["Total orders", stats.totalOrders],
    ["Pending orders", pendingCount],
    ["Total customers", stats.totalCustomers],
    ["Total products", stats.totalProducts],
  ];
  summary.forEach((item) => {
    const cell = sheet.addRow(item).getCell(2);
    cell.numFmt = "#,##0";
    cell.alignment = { horizontal: "left" };
  });
  sheet.addRow([]);

  sheet.addRow(["Recent orders"]).font = { bold: true, size: 13 };
  header(["Order ID", "Customer", "Amount (Rs)", "Status", "Date"]);
  recentOrders.forEach((order) => {
    const row = sheet.addRow([
      order._id?.slice(-6).toUpperCase() || "N/A",
      order.customerName || "N/A",
      order.totalAmount || 0,
      order.status || "N/A",
      order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-GB") : "N/A",
    ]);
    row.getCell(3).numFmt = "#,##0";
  });
  if (recentOrders.length === 0) sheet.addRow(["No orders yet"]);

  const buffer = await workbook.xlsx.writeBuffer();
  const url = URL.createObjectURL(
    new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `ah-collection-report-${new Date().toISOString().slice(0, 10)}.xlsx`;
  link.click();
  URL.revokeObjectURL(url);
}