import Footer from "@/components/Footer";
import PageMotion from "@/components/PageMotion";

/** Dựng lại ở mỗi lần chuyển trang, để chuyển động được gắn đúng vào nội dung mới. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageMotion><main>{children}</main><Footer /></PageMotion>;
}
