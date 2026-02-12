"use client";

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0A1322, #0F1B33, #142644)", // Midnight Blue gradient
      color: "#F5F5DC",
      fontFamily: "sans-serif",
      padding: "60px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center"
    }}>
      <div style={{ maxWidth: "1000px" }}>

        {/* عنوان اصلی با خط طلایی زیرش */}
        <h1 style={{
          fontSize: "54px",
          fontWeight: "bold",
          marginBottom: "8px",
          letterSpacing: "2px",
          position: "relative",
          display: "inline-block"
        }}>
          LAMARA
          <span style={{
            display: "block",
            height: "4px",
            width: "60%",
            backgroundColor: "#FFC845", // خط طلایی
            margin: "8px auto 0"
          }}></span>
        </h1>

        {/* توضیح کوتاه */}
        <p style={{
          fontSize: "20px",
          lineHeight: "1.8",
          marginBottom: "50px",
          opacity: 0.85,
        }}>
          بازار هوشمند و امن خرید و فروش خودرو. قیمت واقعی خودروها، فروشندگان معتبر و معامله امن.
        </p>

        {/* دکمه‌ها – برجسته طلایی با افکت Hover */}
        <div style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "60px"
        }}>
          <button style={{
            backgroundColor: "#FFC845", // طلایی برجسته
            color: "#0A1322", // متن تیره روی طلایی
            padding: "16px 40px",
            borderRadius: "12px",
            border: "none",
            fontSize: "18px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 6px 15px rgba(255, 200, 0, 0.6)"
          }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = "#FFB830"}
          onMouseOut={e => e.currentTarget.style.backgroundColor = "#FFC845"}>
            ثبت آگهی خودرو
          </button>

          <button style={{
            backgroundColor: "#FFC845",
            color: "#0A1322",
            padding: "16px 40px",
            borderRadius: "12px",
            border: "none",
            fontSize: "18px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 6px 15px rgba(255, 200, 0, 0.6)"
          }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = "#FFB830"}
          onMouseOut={e => e.currentTarget.style.backgroundColor = "#FFC845"}>
            مشاهده خودروها
          </button>
        </div>

        {/* ویژگی‌های کلیدی لامارا */}
        <div style={{
          background: "rgba(255,255,255,0.05)",
          padding: "30px",
          borderRadius: "15px",
          border: "1px solid rgba(255,255,255,0.2)",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
          alignItems: "center",
        }}>
          <div>
            <h3 style={{ marginBottom: "10px" }}>ویژگی‌های کلیدی لامارا</h3>
            <ul style={{ lineHeight: "2", listStyle: "none", padding: 0, textAlign: "center" }}>
              <li>قیمت واقعی خودرو با تحلیل هوش مصنوعی</li>
              <li>سیستم پشتیبانی هوشمند ۲۴/۷</li>
              <li>پرداخت امن با درگاه ایرانی</li>
              <li>پیامک هشدار کاهش یا افزایش قیمت خودرو موردنظر</li>
              <li>آمار دقیق فروش خودروهای مختلف امروز</li>
            </ul>
          </div>

          {/* سه باکس پایین سایت */}
          <div style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            justifyContent: "center"
          }}>
            <div style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: "12px",
              padding: "20px",
              border: "1px solid rgba(255,255,255,0.15)",
              width: "280px",
              textAlign: "center"
            }}>
              <h4>پشتیبانی هوشمند</h4>
              <p style={{opacity:0.85}}>تیم ما آماده پاسخگویی و حل سریع مشکلات شما هستند.</p>
            </div>

            <div style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: "12px",
              padding: "20px",
              border: "1px solid rgba(255,255,255,0.15)",
              width: "280px",
              textAlign: "center"
            }}>
              <h4>درگاه پرداخت امن</h4>
              <p style={{opacity:0.85}}>پرداخت شما کاملاً امن و تضمین‌شده است.</p>
            </div>

            <div style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: "12px",
              padding: "20px",
              border: "1px solid rgba(255,255,255,0.15)",
              width: "280px",
              textAlign: "center"
            }}>
              <h4>آمار و هشدار قیمت</h4>
              <p style={{opacity:0.85}}>مشاهده قیمت واقعی خودروها و دریافت پیامک هشدار قیمت‌ها.</p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}