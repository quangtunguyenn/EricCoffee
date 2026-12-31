/** 160000 thành 160.000đ. Tự chèn dấu chấm để máy chủ và trình duyệt luôn cho cùng kết quả. */
export const vnd = (n: number) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}đ`;
