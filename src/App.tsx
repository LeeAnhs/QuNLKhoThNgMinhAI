import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";

type Route = "/" | "/login" | "/products" | "/transactions" | "/analytics";
type IconName =
  | "box"
  | "grid"
  | "package"
  | "swap"
  | "chart"
  | "logout"
  | "search"
  | "plus"
  | "arrow"
  | "sparkle"
  | "close"
  | "send"
  | "chevron"
  | "calendar"
  | "filter"
  | "edit"
  | "pause"
  | "info"
  | "alert";

function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    box: <><path d="m21 8-9 5-9-5"/><path d="m3 8 9-5 9 5v10l-9 5-9-5Z"/><path d="M12 13v10"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    package: <><path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="M3.3 7 12 12l8.7-5"/><path d="M12 22V12"/></>,
    swap: <><path d="M7 7h11l-3-3"/><path d="m18 7-3 3"/><path d="M17 17H6l3 3"/><path d="m6 17 3-3"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/></>,
    logout: <><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
    sparkle: <><path d="m12 3-1.2 4.1a5.4 5.4 0 0 1-3.7 3.7L3 12l4.1 1.2a5.4 5.4 0 0 1 3.7 3.7L12 21l1.2-4.1a5.4 5.4 0 0 1 3.7-3.7L21 12l-4.1-1.2a5.4 5.4 0 0 1-3.7-3.7Z"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>,
    filter: <path d="M4 5h16l-6 7v5l-4 2v-7Z"/>,
    edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></>,
    pause: <><path d="M8 5v14M16 5v14"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></>,
    alert: <><path d="M10.3 3.6 2.4 18a2 2 0 0 0 1.8 3h15.6a2 2 0 0 0 1.8-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></>,
  };
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const nav = [
  { path: "/" as Route, label: "Tổng quan", icon: "grid" as IconName },
  { path: "/products" as Route, label: "Danh mục hàng hóa", icon: "package" as IconName },
  { path: "/transactions" as Route, label: "Giao dịch & Lịch sử", icon: "swap" as IconName },
  { path: "/analytics" as Route, label: "Phân tích & Gợi ý nhập", icon: "chart" as IconName },
];

const products = [
  { sku: "PK-001", name: "Chuột Logitech M331", group: "Phụ kiện", unit: "Cái", price: "355.000", initial: 40, current: 4, min: 10, status: "Tồn thấp" },
  { sku: "PK-004", name: "Cáp sạc Anker 60W", group: "Phụ kiện", unit: "Cái", price: "290.000", initial: 35, current: 0, min: 12, status: "Hết hàng" },
  { sku: "LK-007", name: "Ổ cứng SSD Kingston 1TB", group: "Linh kiện", unit: "Cái", price: "1.680.000", initial: 20, current: 5, min: 8, status: "Tồn thấp" },
  { sku: "LK-009", name: "RAM Corsair 16GB DDR5", group: "Linh kiện", unit: "Thanh", price: "1.120.000", initial: 30, current: 7, min: 10, status: "Tồn thấp" },
  { sku: "VP-002", name: "Giấy in Double A A4 70gsm", group: "Văn phòng phẩm", unit: "Ram", price: "78.000", initial: 120, current: 0, min: 20, status: "Hết hàng" },
  { sku: "TB-012", name: "Màn hình Dell P2422H 24 inch", group: "Thiết bị", unit: "Cái", price: "3.950.000", initial: 24, current: 18, min: 5, status: "Đủ hàng" },
  { sku: "PK-099", name: "Webcam HD", group: "Phụ kiện", unit: "Cái", price: "520.000", initial: 15, current: 3, min: 5, status: "Ngừng SD" },
];

const transactions = [
  { id: "GD-241214-018", date: "14/12/2026", type: "XUẤT", item: "PK-001 — Chuột Logitech M331", qty: "−6", user: "Nguyễn Minh", note: "Cấp phòng Kinh doanh" },
  { id: "GD-241214-017", date: "14/12/2026", type: "NHẬP", item: "LK-009 — RAM Corsair 16GB", qty: "+20", user: "Lê Xuân Ánh", note: "Nhập PO-8291" },
  { id: "GD-241213-016", date: "13/12/2026", type: "XUẤT", item: "VP-002 — Giấy in Double A A4", qty: "−5", user: "Trần Thu Hà", note: "Cấp văn phòng" },
  { id: "GD-241213-015", date: "13/12/2026", type: "NHẬP", item: "PK-004 — Cáp sạc Anker 60W", qty: "+30", user: "Lê Xuân Ánh", note: "Bổ sung tồn tối thiểu" },
  { id: "GD-241212-014", date: "12/12/2026", type: "XUẤT", item: "TB-012 — Màn hình Dell P2422H", qty: "−3", user: "Nguyễn Minh", note: "Bàn giao nhân sự mới" },
];

const analytics = [
  { item: "PK-004 — Cáp sạc Anker 60W", current: 0, min: 12, out: 19, avg: "2,7", forecast: 19, suggest: "+31 cái", cost: "8.990.000", note: "Tồn 0 + nhu cầu dự báo 19 + tồn an toàn 12" },
  { item: "VP-002 — Giấy in Double A A4", current: 0, min: 20, out: 14, avg: "2,0", forecast: 14, suggest: "+20 cái", cost: "1.560.000", note: "Ưu tiên bổ sung mức tồn tối thiểu 20 ram" },
  { item: "PK-001 — Chuột Logitech M331", current: 4, min: 10, out: 12, avg: "1,7", forecast: 12, suggest: "+11 cái", cost: "3.905.000", note: "Dự báo 12 − tồn 4 + biên an toàn 3" },
  { item: "LK-009 — RAM Corsair 16GB DDR5", current: 7, min: 10, out: 6, avg: "0,9", forecast: 6, suggest: "+0 Đủ hàng", cost: "0", note: "Lô hàng +20 vừa nhập, đủ đáp ứng nhu cầu dự báo" },
  { item: "TB-012 — Màn hình Dell P2422H", current: 18, min: 5, out: 3, avg: "0,4", forecast: 3, suggest: "+0 Đủ hàng", cost: "0", note: "Tồn sau dự báo vẫn cao hơn mức tối thiểu" },
  { item: "PK-020 — Tai nghe Bluetooth Mới", current: 8, min: 5, out: "—", avg: "—", forecast: "—", suggest: "Chưa đủ DL", cost: "395.000", note: "Mặt hàng mới tạo < 7 ngày lịch sử chuẩn", muted: true },
];

function Badge({ children, tone = "slate" }: { children: ReactNode; tone?: "green" | "amber" | "red" | "slate" | "blue" | "purple" }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function Button({ children, onClick, tone = "primary", className = "", type = "button" }: { children: ReactNode; onClick?: () => void; tone?: "primary" | "secondary" | "purple" | "ghost"; className?: string; type?: "button" | "submit" }) {
  return <button type={type} onClick={onClick} className={`btn btn-${tone} ${className}`}>{children}</button>;
}

function Input({ label, children }: { label: string; children: ReactNode }) {
  return <label className="field"><span>{label}</span>{children}</label>;
}

function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return <div className="page-header"><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{actions && <div className="header-actions">{actions}</div>}</div>;
}

function Shell({ route, go, children, openCopilot }: { route: Route; go: (r: Route) => void; children: ReactNode; openCopilot: () => void }) {
  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={() => go("/")}><span className="brand-mark"><Icon name="box" size={22}/></span><span>AI Inventory Intelligence</span></button>
      <nav className="nav-tabs" aria-label="Điều hướng chính">
        {nav.map((item) => <button key={item.path} onClick={() => go(item.path)} className={route === item.path ? "active" : ""}><Icon name={item.icon} size={16}/><span>{item.label}</span></button>)}
      </nav>
      <div className="user-actions">
        <span className="role-pill"><span className="online-dot"/>MANAGER <b>•</b> Lê Xuân Ánh</span>
        <button className="logout" onClick={() => go("/login")}><Icon name="logout" size={16}/><span>Đăng xuất</span></button>
      </div>
    </header>
    <main className="main-content">{children}</main>
    <button className="copilot-fab" onClick={openCopilot}><Icon name="sparkle" size={18}/> Hỏi AI Copilot</button>
  </div>;
}

function Login({ go }: { go: (r: Route) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const submit = (e: FormEvent) => { e.preventDefault(); go("/"); };
  const fill = (role: "manager" | "staff") => { setUsername(role); setPassword("inventory2026"); };
  return <div className="login-page">
    <div className="login-orb orb-one"/><div className="login-orb orb-two"/>
    <div className="login-card">
      <div className="login-logo"><Icon name="box" size={29}/></div>
      <h1>AI Inventory Intelligence</h1>
      <p className="login-subtitle">Hệ thống Quản lý kho thông minh</p>
      <form onSubmit={submit}>
        <Input label="Tên đăng nhập"><div className="input-wrap"><span className="input-symbol">ID</span><input required value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Nhập tên đăng nhập"/></div></Input>
        <Input label="Mật khẩu"><div className="input-wrap"><span className="input-symbol">••</span><input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Nhập mật khẩu"/></div></Input>
        <Button type="submit" className="login-submit">Đăng nhập <Icon name="arrow" size={17}/></Button>
      </form>
      <div className="demo-divider"><span>Tài khoản Demo nhanh</span></div>
      <div className="demo-buttons">
        <button onClick={() => fill("manager")}><span className="avatar">M</span><span><b>Quản lý kho</b><small>MANAGER</small></span></button>
        <button onClick={() => fill("staff")}><span className="avatar staff">S</span><span><b>Thủ kho</b><small>STAFF</small></span></button>
      </div>
    </div>
    <p className="login-footer">© 2026 AI Inventory Intelligence · Bảo mật dữ liệu doanh nghiệp</p>
  </div>;
}

function KpiCard({ label, value, sub, tone, icon }: { label: string; value: string; sub: string; tone: string; icon: IconName }) {
  return <div className={`kpi-card kpi-${tone}`}><div className="kpi-top"><div className="kpi-icon"><Icon name={icon} size={19}/></div><span>{label}</span></div><strong>{value}</strong><p>{sub}</p></div>;
}

function Dashboard({ go }: { go: (r: Route) => void }) {
  const bars = [{ d: "T2", i: 48, o: 28 }, { d: "T3", i: 72, o: 45 }, { d: "T4", i: 38, o: 61 }, { d: "T5", i: 85, o: 52 }, { d: "T6", i: 55, o: 75 }, { d: "T7", i: 68, o: 36 }, { d: "CN", i: 29, o: 42 }];
  const alerts = [products[1], products[4], products[0], products[2]];
  return <>
    <PageHeader title="Tổng quan tồn kho" subtitle="Số liệu cập nhật tức thời từ lịch sử Nhập – Xuất bất biến" actions={<><span className="live-update"><span/>Dữ liệu trực tiếp</span><span className="date-chip"><Icon name="calendar" size={15}/>14/12/2026</span></>}/>
    <div className="kpi-grid">
      <KpiCard label="MẶT HÀNG HOẠT ĐỘNG" value="22 SKU" sub="1.485 đơn vị tồn • 1 SKU ngừng SD" tone="blue" icon="package"/>
      <KpiCard label="TỔNG GIÁ TRỊ TỒN KHO" value="286.450.000 ₫" sub="Tồn hiện tại × Đơn giá nhập" tone="green" icon="chart"/>
      <KpiCard label="CẢNH BÁO TỒN THẤP (≤ MIN)" value="4 SKU" sub="Cần xem xét bổ sung sớm" tone="amber" icon="alert"/>
      <KpiCard label="HẾT HÀNG (= 0)" value="2 SKU" sub="Đã khóa xuất để chống âm kho" tone="red" icon="pause"/>
    </div>
    <div className="dashboard-grid">
      <section className="card attention-card">
        <div className="card-header"><div><h2>Mặt hàng cần chú ý</h2><p>Tồn hiện tại ≤ Tồn tối thiểu</p></div><button className="text-link" onClick={() => go("/analytics")}>Xem Gợi ý nhập <Icon name="arrow" size={15}/></button></div>
        <div className="table-scroll"><table><thead><tr><th>Mã SKU</th><th>Tên hàng</th><th className="num">Tồn</th><th className="num">Tối thiểu</th><th>Trạng thái</th><th/></tr></thead>
        <tbody>{alerts.map((p) => <tr key={p.sku}><td><b className="sku">{p.sku}</b></td><td><strong>{p.name}</strong></td><td className={`num quantity ${p.current === 0 ? "danger" : "warning"}`}>{p.current}</td><td className="num">{p.min}</td><td><Badge tone={p.current === 0 ? "red" : "amber"}>{p.status}</Badge></td><td><button className="small-action" onClick={() => go("/transactions")}><Icon name="plus" size={14}/> Nhập kho</button></td></tr>)}</tbody></table></div>
      </section>
      <div className="right-stack">
        <section className="card chart-card">
          <div className="card-header"><div><h2>Nhập – Xuất trong 7 ngày</h2><p>08/12 – 14/12/2026</p></div><div className="legend"><span><i className="green"/>Nhập</span><span><i className="amber"/>Xuất</span></div></div>
          <div className="bar-chart"><div className="grid-lines"><i/><i/><i/></div>{bars.map((b) => <div className="bar-day" key={b.d}><div className="bars"><span className="bar in" style={{ height: `${b.i}%` }}/><span className="bar out" style={{ height: `${b.o}%` }}/></div><b>{b.d}</b></div>)}</div>
        </section>
        <section className="card activity-card">
          <div className="card-header"><div><h2>Giao dịch gần nhất</h2><p>Cập nhật theo thời gian thực</p></div><button className="icon-more">•••</button></div>
          <div className="activity-list">
            {transactions.slice(1, 4).map((t, i) => <div className="activity" key={t.id}><div className={`activity-icon ${t.type === "NHẬP" ? "in" : "out"}`}><Icon name={t.type === "NHẬP" ? "plus" : "arrow"} size={16}/></div><div><b>{t.item.split(" — ")[1]}</b><span>{t.id} · {i === 0 ? "10 phút trước" : i === 1 ? "1 giờ trước" : "Hôm qua"}</span></div><strong className={t.type === "NHẬP" ? "green-text" : "amber-text"}>{t.qty}</strong></div>)}
          </div>
        </section>
      </div>
    </div>
  </>;
}

function Products({ openModal }: { openModal: () => void }) {
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(products);
  const [activeSku, setActiveSku] = useState<string | null>(null);
  const doFilter = () => setFiltered(products.filter((p) => `${p.sku} ${p.name}`.toLowerCase().includes(search.toLowerCase())));
  const reset = () => { setSearch(""); setFiltered(products); };
  return <>
    <PageHeader title="Danh mục hàng hóa" subtitle="Quản lý thông tin, định mức tồn và trạng thái mặt hàng" actions={<Button onClick={openModal}><Icon name="plus" size={17}/> Thêm mặt hàng mới</Button>}/>
    <section className="card filter-card">
      <div className="search-field"><Icon name="search" size={18}/><input value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === "Enter" && doFilter()} placeholder="Tìm theo mã SKU hoặc tên mặt hàng..."/></div>
      <select><option>Nhóm hàng: Tất cả</option><option>Phụ kiện</option><option>Linh kiện</option><option>Thiết bị</option></select>
      <select><option>Mức tồn: Tất cả</option><option>Đủ hàng</option><option>Tồn thấp</option><option>Hết hàng</option></select>
      <select><option>Trạng thái: Cả ngừng SD</option><option>Đang hoạt động</option></select>
      <Button onClick={doFilter}><Icon name="filter" size={16}/> Lọc</Button><Button tone="secondary" onClick={reset}>Đặt lại</Button>
    </section>
    <section className="card data-card">
      <div className="table-meta"><div><h2>Danh sách mặt hàng</h2><p>Hiển thị {filtered.length} trên tổng số 23 mặt hàng</p></div><span>Cập nhật gần nhất: 14/12/2026, 15:42</span></div>
      <div className="table-scroll"><table className="product-table"><thead><tr><th>Mã SKU</th><th>Tên mặt hàng</th><th>Nhóm hàng</th><th>Đơn vị</th><th className="num">Đơn giá nhập<br/>(VNĐ)</th><th className="num">Tồn đầu kỳ</th><th className="num">Tồn hiện tại</th><th className="num">Tồn tối thiểu</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
      <tbody>{filtered.map((p) => {
        const inactive = p.status === "Ngừng SD" || activeSku === p.sku;
        const status = activeSku === p.sku ? "Ngừng SD" : p.status;
        const tone = status === "Đủ hàng" ? "green" : status === "Tồn thấp" ? "amber" : status === "Hết hàng" ? "red" : "slate";
        return <tr key={p.sku} className={inactive ? "inactive-row" : ""}><td><b className="sku">{p.sku}</b></td><td><strong>{p.name}</strong></td><td>{p.group}</td><td>{p.unit}</td><td className="num money">{p.price}</td><td className="num">{p.initial}</td><td className={`num quantity ${p.current === 0 ? "danger" : p.current <= p.min ? "warning" : ""}`}>{p.current}</td><td className="num">{p.min}</td><td><Badge tone={tone}>{status}</Badge></td><td><div className="row-actions"><button><Icon name="edit" size={14}/>Sửa</button><button onClick={() => setActiveSku(activeSku === p.sku ? null : p.sku)}><Icon name="pause" size={14}/>{inactive ? "Mở lại" : "Ngừng"}</button></div></td></tr>;
      })}</tbody></table></div>
      <div className="pagination"><span>Hiển thị 1–{filtered.length} / 23</span><div><button disabled>‹</button><button className="active">1</button><button>2</button><button>3</button><button>›</button></div></div>
    </section>
  </>;
}

function Transactions() {
  const [kind, setKind] = useState<"IN" | "OUT">("OUT");
  const [qty, setQty] = useState("6");
  const [showAlert, setShowAlert] = useState(true);
  const submit = (e: FormEvent) => { e.preventDefault(); setShowAlert(kind === "OUT" && Number(qty) > 4); };
  return <>
    <PageHeader title="Giao dịch & Báo cáo lịch sử" subtitle="Mọi biến động kho được ghi nhận bất biến và có thể truy vết"/>
    {showAlert && <div className="error-banner"><Icon name="alert" size={21}/><div><b>Không thể lưu phiếu xuất</b><span>Mặt hàng <strong>“PK-001 Chuột Logitech M331”</strong> chỉ còn tồn hiện tại <strong>4 cái</strong> (bạn đang nhập số lượng xuất <strong>{qty || 0} cái</strong>).</span></div><button onClick={() => setShowAlert(false)}><Icon name="close" size={17}/></button></div>}
    <div className="transaction-grid">
      <section className="card form-card">
        <div className="card-header"><div><h2>Tạo phiếu giao dịch kho mới</h2><p>Điền đủ thông tin bắt buộc bên dưới</p></div></div>
        <form onSubmit={submit}>
          <div className="segment"><button type="button" className={kind === "IN" ? "in-active" : ""} onClick={() => { setKind("IN"); setShowAlert(false); }}><span>↓</span> Nhập kho <small>IN</small></button><button type="button" className={kind === "OUT" ? "out-active" : ""} onClick={() => setKind("OUT")}><span>↑</span> Xuất kho <small>OUT</small></button></div>
          <Input label="Mặt hàng *"><select><option>PK-001 — Chuột Logitech M331 (Tồn: 4 cái)</option><option>LK-007 — SSD Kingston 1TB (Tồn: 5 cái)</option></select></Input>
          <div className="two-fields"><Input label="Số lượng *"><div className={`quantity-input ${showAlert ? "invalid" : ""}`}><input type="number" value={qty} onChange={(e) => setQty(e.target.value)} min="1"/><span>Cái</span></div>{showAlert && <small className="field-error">Không được vượt quá tồn hiện tại (4 cái)</small>}</Input><Input label="Ngày giao dịch *"><div className="date-input"><input value="14/12/2026" readOnly/><Icon name="calendar" size={17}/></div></Input></div>
          <Input label="Ghi chú"><textarea rows={4} placeholder="Ví dụ: Cấp thiết bị cho phòng Kinh doanh..."/></Input>
          <div className="stock-hint"><Icon name="info" size={16}/><span>Hệ thống tự động kiểm tra tồn kho trước khi ghi nhận phiếu xuất.</span></div>
          <Button type="submit" className="full-button">Lưu phiếu giao dịch <Icon name="arrow" size={17}/></Button>
        </form>
      </section>
      <section className="card report-card">
        <div className="card-header"><div><h2>Lịch sử & Báo cáo giao dịch theo thời gian</h2><p>Tra cứu và tổng hợp biến động Nhập – Xuất</p></div><Button tone="secondary">Xuất Excel</Button></div>
        <div className="report-filters">
          <Input label="Từ ngày"><input value="08/12/2026" readOnly/></Input><Input label="Đến ngày"><input value="14/12/2026" readOnly/></Input>
          <Input label="Loại phiếu"><select><option>Tất cả</option><option>Nhập kho</option><option>Xuất kho</option></select></Input>
          <Input label="Mặt hàng"><select><option>Tất cả mặt hàng</option><option>PK-001</option></select></Input>
          <Button><Icon name="filter" size={15}/> Lọc báo cáo</Button>
        </div>
        <div className="summary-strip"><div><Icon name="chart" size={18}/><span>Kết quả lọc: <b>18 giao dịch</b></span></div><div><span>Tổng NHẬP: <b className="green-text">+145</b></span><i/><span>Tổng XUẤT: <b className="amber-text">−92</b></span></div></div>
        <div className="table-scroll"><table><thead><tr><th>Mã GD</th><th>Ngày</th><th>Loại</th><th>Mặt hàng</th><th className="num">Số lượng</th><th>Người lập</th><th>Ghi chú</th></tr></thead><tbody>
          {transactions.map((t) => <tr key={t.id}><td><b className="sku">{t.id}</b></td><td>{t.date}</td><td><Badge tone={t.type === "NHẬP" ? "green" : "amber"}>{t.type}</Badge></td><td><strong>{t.item}</strong></td><td className={`num quantity ${t.type === "NHẬP" ? "green-text" : "amber-text"}`}>{t.qty}</td><td>{t.user}</td><td className="note-cell">{t.note}</td></tr>)}
        </tbody></table></div>
      </section>
    </div>
  </>;
}

function Analytics({ openCopilot }: { openCopilot: () => void }) {
  return <>
    <PageHeader title="Phân tích nhu cầu 7 ngày & Dự trù chi phí nhập" subtitle="Dự báo dựa trên lịch sử xuất kho thực tế và mức tồn an toàn" actions={<><span className="date-chip"><Icon name="calendar" size={15}/>Ngày mốc D: <b>14/12/2026</b><small>08/12 – 14/12</small></span><Button tone="purple" onClick={openCopilot}><Icon name="sparkle" size={16}/> Hỏi AI Copilot</Button></>}/>
    <div className="info-banner"><Icon name="info" size={22}/><div><b>Minh bạch dự báo</b><span>Trung bình trượt trên đủ <strong>7 ngày lịch</strong> (ngày không xuất = 0). Tổng dự trù chi phí nhập kỳ này: <strong>14.850.000 ₫</strong>. Kết quả chỉ mang tính tham khảo hỗ trợ quyết định.</span></div></div>
    <div className="analysis-summary">
      <div><span className="summary-icon purple"><Icon name="sparkle" size={20}/></span><p><small>SKU CẦN BỔ SUNG</small><b>3 mặt hàng</b></p></div>
      <div><span className="summary-icon amber"><Icon name="package" size={20}/></span><p><small>TỔNG SL GỢI Ý NHẬP</small><b>62 đơn vị</b></p></div>
      <div><span className="summary-icon green"><Icon name="chart" size={20}/></span><p><small>DỰ TRÙ CHI PHÍ</small><b>14.850.000 ₫</b></p></div>
    </div>
    <section className="card data-card analytics-card">
      <div className="table-meta"><div><h2>Bảng phân tích & gợi ý nhập hàng</h2><p>Công thức: MAX(0, Dự báo 7 ngày + Tồn tối thiểu − Tồn hiện tại)</p></div><Badge tone="purple">AI hỗ trợ giải thích</Badge></div>
      <div className="table-scroll"><table><thead><tr><th>Mặt hàng (SKU – Tên)</th><th className="num">Tồn hiện tại</th><th className="num">Tồn tối thiểu</th><th className="num">Xuất 7 ngày</th><th className="num">TB/ngày</th><th className="num">Dự báo 7 ngày</th><th>Gợi ý nhập</th><th className="num">Dự trù chi phí (VNĐ)</th><th>Giải thích chi tiết</th></tr></thead>
      <tbody>{analytics.map((a) => <tr key={a.item} className={a.muted ? "inactive-row" : ""}><td><strong>{a.item}</strong></td><td className="num quantity">{a.current}</td><td className="num">{a.min}</td><td className="num">{a.out}</td><td className="num">{a.avg}</td><td className="num">{a.forecast}</td><td><Badge tone={a.muted ? "slate" : a.suggest.includes("Đủ") ? "green" : "amber"}>{a.suggest}</Badge></td><td className="num money">{a.cost}</td><td className={a.muted ? "italic-note" : "explain"}>{a.note}</td></tr>)}</tbody></table></div>
      <div className="analysis-footer"><Icon name="info" size={15}/> Dữ liệu được tính đến 23:59 ngày 14/12/2026. Mỗi giao dịch chỉ được ghi nhận một lần.</div>
    </section>
  </>;
}

function ProductModal({ close }: { close: () => void }) {
  const [saved, setSaved] = useState(false);
  return <div className="modal-backdrop" onMouseDown={close}><div className="modal" onMouseDown={(e) => e.stopPropagation()}>
    <div className="modal-header"><div><span className="modal-icon"><Icon name="package" size={20}/></span><div><h2>Thêm mặt hàng mới</h2><p>Thiết lập thông tin và định mức tồn kho</p></div></div><button onClick={close}><Icon name="close" size={19}/></button></div>
    {saved ? <div className="saved-state"><span>✓</span><h3>Đã thêm mặt hàng thành công</h3><p>Mặt hàng mới đã sẵn sàng để nhập kho.</p><Button onClick={close}>Hoàn tất</Button></div> :
    <form onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
      <div className="modal-grid"><Input label="Mã SKU *"><input required placeholder="VD: PK-021"/></Input><Input label="Tên mặt hàng *"><input required placeholder="Nhập tên đầy đủ"/></Input>
      <Input label="Nhóm hàng *"><select><option>Chọn nhóm hàng</option><option>Phụ kiện</option><option>Linh kiện</option><option>Thiết bị</option></select></Input><Input label="Đơn vị *"><select><option>Cái</option><option>Ram</option><option>Thanh</option><option>Bộ</option></select></Input>
      <Input label="Đơn giá nhập (VNĐ) *"><input type="number" placeholder="0"/></Input><Input label="Tồn đầu kỳ *"><input type="number" placeholder="0"/></Input>
      <Input label="Tồn tối thiểu *"><input type="number" placeholder="0"/></Input></div>
      <div className="modal-note"><Icon name="info" size={17}/> Tồn tối thiểu được dùng để tự động cảnh báo và đề xuất nhập hàng.</div>
      <div className="modal-actions"><Button tone="secondary" onClick={close}>Hủy</Button><Button type="submit"><Icon name="plus" size={16}/> Thêm mặt hàng</Button></div>
    </form>}
  </div></div>;
}

function Copilot({ close, go }: { close: () => void; go: (r: Route) => void }) {
  const [input, setInput] = useState("");
  const [extra, setExtra] = useState<string[]>([]);
  const send = (text?: string) => { const q = text || input; if (!q.trim()) return; setExtra((x) => [...x, q]); setInput(""); };
  return <><div className="drawer-shade" onClick={close}/><aside className="copilot-drawer">
    <div className="copilot-head"><div><span className="copilot-logo"><Icon name="sparkle" size={20}/></span><div><h2>AI Inventory Copilot</h2><span><i/>Gemini AI • Chỉ đọc</span></div></div><button onClick={close}><Icon name="close" size={20}/></button></div>
    <div className="copilot-body">
      <div className="ai-notice"><Icon name="info" size={16}/><span>Copilot chỉ phân tích dữ liệu, không tự thay đổi tồn kho hoặc tạo phiếu.</span></div>
      <div className="message user-msg"><span>Bạn</span><p>Tuần này mặt hàng nào cần ưu tiên nhập và dự trù hết bao nhiêu tiền?</p><time>15:42</time></div>
      <div className="message ai-msg"><span className="ai-label"><Icon name="sparkle" size={14}/> AI Copilot</span><div className="ai-answer"><p>Dựa trên tồn kho và nhu cầu 7 ngày, tôi đề xuất ưu tiên:</p><ol>
        <li><b>PK-004 — Cáp sạc Anker 60W</b><span>Hết hàng · Gợi ý nhập 31 cái</span><strong>8.990.000 ₫</strong></li>
        <li><b>PK-001 — Chuột Logitech M331</b><span>Tồn 4/10 · Gợi ý nhập 11 cái</span><strong>3.905.000 ₫</strong></li>
        <li><b>LK-009 — RAM Corsair 16GB</b><span>Nhu cầu tăng · Theo dõi sát tuần tới</span><strong>1.955.000 ₫</strong></li>
      </ol><div className="ai-total"><span>Tổng dự trù ước tính</span><b>14.850.000 ₫</b></div><p className="ai-caveat">Nên ưu tiên PK-004 trước vì đã hết hàng và có nhu cầu dự báo cao nhất.</p></div>
      <button className="trace">Đã gọi: get_low_stock, get_forecast_7d</button><time>15:42</time></div>
      {extra.map((q, i) => <div key={i}><div className="message user-msg"><span>Bạn</span><p>{q}</p></div><div className="message ai-msg compact"><span className="ai-label"><Icon name="sparkle" size={14}/> AI Copilot</span><div className="ai-answer"><p>Tôi đã phân tích dữ liệu kho hiện tại. Bạn có thể xem chi tiết trong bảng Phân tích & Gợi ý nhập.</p><button className="inline-link" onClick={() => { go("/analytics"); close(); }}>Mở trang phân tích <Icon name="arrow" size={14}/></button></div></div></div>)}
    </div>
    <div className="copilot-compose"><p>Gợi ý câu hỏi</p><div className="prompt-chips">{["Hàng nào đang hết?", "Tóm tắt tình hình kho hôm nay", "Dự trù chi phí nhập tuần tới"].map((x) => <button key={x} onClick={() => send(x)}>{x}</button>)}</div><div className="compose-row"><textarea rows={2} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} placeholder="Hỏi về tồn kho, dự báo, giao dịch..."/><button onClick={() => send()} aria-label="Gửi"><Icon name="send" size={18}/></button></div><small>AI có thể đưa ra thông tin chưa chính xác. Hãy kiểm tra dữ liệu quan trọng.</small></div>
  </aside></>;
}

export default function App() {
  const normalize = (path: string): Route => nav.some((x) => x.path === path) || path === "/login" ? path as Route : "/";
  const [route, setRoute] = useState<Route>(() => normalize(window.location.pathname));
  const [copilot, setCopilot] = useState(false);
  const [modal, setModal] = useState(false);
  useEffect(() => {
    const pop = () => setRoute(normalize(window.location.pathname));
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  const go = (next: Route) => { window.history.pushState({}, "", next); setRoute(next); setCopilot(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const screen = useMemo(() => {
    if (route === "/") return <Dashboard go={go}/>;
    if (route === "/products") return <Products openModal={() => setModal(true)}/>;
    if (route === "/transactions") return <Transactions/>;
    return <Analytics openCopilot={() => setCopilot(true)}/>;
  }, [route]);
  if (route === "/login") return <Login go={go}/>;
  return <Shell route={route} go={go} openCopilot={() => setCopilot(true)}>{screen}{modal && <ProductModal close={() => setModal(false)}/>} {copilot && <Copilot close={() => setCopilot(false)} go={go}/>}</Shell>;
}
