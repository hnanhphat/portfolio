// Toàn bộ nội dung portfolio nằm ở đây, cả tiếng Anh (en) lẫn tiếng Việt (vi).
// Sửa chữ: tìm đúng khối `en` hoặc `vi` bên dưới. Dữ liệu dùng chung (email, link, stack công nghệ) nằm ngay đầu file.

export type Lang = "en" | "vi";
export const LANGS: Lang[] = ["en", "vi"];

/** Dữ liệu dùng chung cho mọi ngôn ngữ. */
export const profile = {
  name: "Phat Hoang",
  role: "Frontend Developer",
  email: "hnanhphat@gmail.com",
  linkedin: "https://www.linkedin.com/in/hnanhphat/",
  github: "", // Điền link GitHub khi sẵn sàng; để trống thì link GitHub sẽ ẩn
  cvUrl: "/PhatHoang_FrontendDeveloper_CV.pdf", // Đặt file PDF vào thư mục public/
};

export type StatusKey = "live" | "progress" | "client" | "personal";

export type ProjectBase = {
  id: "brandops" | "brandlens" | "domora" | "tarot";
  title: string;
  status: StatusKey;
  stack: string[];
  /** Ảnh chụp màn hình trong public/work/ */
  image: string;
  demoUrl?: string;
  codeUrl?: string;
};

/** Phần không đổi theo ngôn ngữ của từng dự án. Mô tả nằm trong `projects` của mỗi ngôn ngữ. */
export const projectBase: ProjectBase[] = [
  {
    id: "brandops",
    title: "BrandOps",
    status: "personal",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest"],
    image: "/work/brandops.webp",
    demoUrl: "https://brandops.vercel.app",
    codeUrl: "",
  },
  {
    id: "brandlens",
    title: "BrandLens",
    status: "personal",
    stack: ["Next.js", "React", "TypeScript", "TanStack Query", "TanStack Virtual", "Vitest"],
    image: "/work/brandlens.webp",
    demoUrl: "https://brandlens.vercel.app",
    codeUrl: "",
  },
  {
    id: "domora",
    title: "Domora",
    status: "personal",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Server Actions"],
    image: "/work/domora.webp",
    demoUrl: "https://domora.vercel.app",
    codeUrl: "",
  },
  {
    id: "tarot",
    title: "Lunisol",
    status: "personal",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Gemini API", "Vitest", "Playwright"],
    image: "/work/lunisol.webp",
    demoUrl: "https://lunisol.vercel.app",
    codeUrl: "",
  },
];

export type Content = {
  /** Tên hiển thị (có dấu ở bản tiếng Việt). */
  person: { first: string; last: string };
  meta: { title: string; description: string };
  ui: {
    skip: string;
    language: string;
    nav: { work: string; caseStudy: string; about: string; contact: string; cv: string };
    status: Record<StatusKey, string>;
    links: { tryDemo: string; liveDemo: string; source: string };
    preloaderLabel: string;
    preloaderWords: string[];
    pauseScene: string;
    playScene: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    summary: string;
    downloadCv: string;
    seeWork: string;
    facts: { value: string; label: string }[];
  };
  work: { label: string; title: string; projects: Record<ProjectBase["id"], string>; tries: Record<ProjectBase["id"], string>; alts: Record<ProjectBase["id"], string> };
  caseStudy: {
    label: string;
    title: string;
    blurb: string;
    sections: { heading: string; body: string }[];
  };
  skills: { label: string; title: string; groups: { group: string; note: string; items: string[] }[] };
  about: { label: string; title: string; story: string[] };
  contact: {
    pauseSky: string;
    playSky: string;
    label: string;
    titleLead: string;
    titleEm: string;
    linkedin: string;
    github: string;
    download: string;
    backToTop: string;
  };
  permission: {
    title: string;
    example: string;
    roleGroup: string;
    module: string;
    view: string;
    create: string;
    roles: Record<"Viewer" | "Editor" | "Manager", string>;
    modules: Record<"Brands" | "Customers" | "Reports" | "Expenses", string>;
    summary: (role: string, canView: number, total: number, canCreate: number) => string;
    aria: (role: string, action: "view" | "create", module: string) => string;
  };
  approval: {
    title: string;
    example: string;
    approved: string;
    pending: string;
    waiting: string;
    approveAs: (step: string) => string;
    sendBack: string;
    reset: string;
    request: string;
    waitingFor: (step: string) => string;
    submitted: (to: string) => string;
    allApproved: string;
    stepApproved: (from: string, to: string) => string;
    sentBack: (from: string, to: string) => string;
  };
};

const en: Content = {
  person: { first: "Phat", last: "Hoang" },
  meta: {
    title: "Phat Hoang | Frontend Developer",
    description:
      "Frontend Developer in Ho Chi Minh City. React, Next.js and TypeScript for permission systems, data-heavy dashboards and approval workflows.",
  },
  ui: {
    skip: "Skip to content",
    language: "Language",
    nav: { work: "Work", caseStudy: "Case study", about: "About", contact: "Contact", cv: "CV" },
    status: { live: "Live", progress: "In progress", client: "Client work", personal: "Personal project" },
    links: { tryDemo: "Try the demo", liveDemo: "Live demo", source: "Source code" },
    preloaderLabel: "Phat Hoang, Frontend Developer",
    preloaderWords: ["Interfaces", "Permissions", "Dashboards"],
    pauseScene: "Pause scene",
    playScene: "Play scene",
  },
  hero: {
    eyebrow: "Frontend Developer in Ho Chi Minh City",
    headline:
      "I'm a frontend developer. Lately that means interfaces for internal business systems: permissions, dashboards and approval flows.",
    summary:
      "7+ years in web, 4+ with React, Next.js and TypeScript. I'm looking for a frontend role, on-site in Ho Chi Minh City or remote.",
    downloadCv: "Download CV",
    seeWork: "See my work",
    facts: [
      { value: "7+", label: "years in web development" },
      { value: "4+", label: "years with React and Next.js" },
      { value: "4", label: "internal systems I'm responsible for" },
      { value: "~50", label: "people use them" },
    ],
  },
  work: {
    label: "Work",
    title: "Projects I can talk through in detail",
    projects: {
      brandops:
        "An internal management system for a multi-brand team, built on my own with generated data. It has role-based access that is re-checked on every request, a Lead, Head and Finance approval chain for tickets, and CSV import and export that rejects a bad file as a whole instead of half-importing it.",
      brandlens:
        "An analytics dashboard over 500,000 generated sessions, built to stay responsive: filtering and sorting run on the server, the session table is virtualized, and every filter lives in the URL so a link reproduces the exact view.",
      domora:
        "A dashboard for managing WordPress sites on aaPanel and setting up redirects between domains. It is a demo on simulated data and does not connect to a real aaPanel. Access is split into admin, team leader and SEO, and the rules are checked in the interface and again inside the Server Actions. Bulk redirects start from a pasted list of domains: each line is matched, shown in a check table, and only then applied.",
      tarot:
        "A tarot web app, renamed from Daily Tarot. You choose a spread, pick cards from a fanned deck, and the server streams an interpretation from Gemini that answers your own question. A reading can be shared as an image or as a link that does not contain the question. The AI route is rate limited, and unit and end-to-end tests run in CI.",
    },
    tries: {
      brandops:
        "Try it: sign in as lan@ops.example (password demo1234), the Lead, and approve a pending expense ticket. Then sign in as vy@ops.example to see the same screens read-only.",
      brandlens:
        "Try it: filter by brand or channel, sort the session log by any column, then copy the address bar. The link reopens the same view.",
      domora:
        "Try it: use the user switcher in the sidebar to move between admin, leader and SEO, then paste a few domains into Operations to check a redirect.",
      tarot:
        "Try it: ask a question, pick your cards from the fanned deck and flip them.",
    },
    alts: {
      brandops: "BrandOps expense tickets screen: each ticket moves from Lead to Head to Finance, with Approve and Reject buttons.",
      brandlens: "BrandLens dashboard with filters, six KPIs, a daily sessions chart and a breakdown by channel.",
      domora: "Domora Operations screen: a pasted list of domains is checked against the system before a bulk redirect.",
      tarot: "Lunisol card picking screen: a fanned deck where the reader chooses three cards for their question.",
    },
  },
  caseStudy: {
    label: "Case study",
    title: "One permission model for four internal systems",
    blurb:
      "I'm the only frontend developer, and I also own the UX/UI, for four connected internal apps (SSO, MasterData, Report and CPD), used by around 50 people.",
    sections: [
      {
        heading: "Problem",
        body: "People with different responsibilities needed different access across several systems, for example viewing a brand without being allowed to create one. Building those rules separately in each app would have meant four slightly different versions to maintain.",
      },
      {
        heading: "Approach",
        body: "I designed an action-level permission model (view and create per module) and defined its data structure and API contract with the backend developer. I then implemented it across all four systems on top of a central SSO, with token and session handling and user, team and role management.",
      },
      {
        heading: "Approval workflow",
        body: "In the CPD (Cost Per Day) system, expense requests move through a multi-step approval flow. Each step sends notifications, and what a person can do depends on both their permissions and the status of the request.",
      },
      {
        heading: "Outcome",
        body: "One permission model shared by every system, and dashboards that bring costs, assignments and ad performance from GA4, Ahrefs and Similarweb into one place. The interface kept getting adjusted from stakeholder feedback.",
      },
    ],
  },
  skills: {
    label: "Skills",
    title: "What I work with",
    groups: [
      {
        group: "Frontend",
        note: "Daily work on four internal systems, and in BrandOps, BrandLens, Domora and Lunisol.",
        items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5 / CSS3", "MUI", "Redux", "Context API", "GSAP", "Responsive design"],
      },
      {
        group: "Data & integration",
        note: "A shared permission model and approval workflow at work. In BrandOps, token refresh and permission checks on every request.",
        items: ["REST APIs (Axios)", "GraphQL", "Authentication & permissions", "Handsontable", "Data visualization"],
      },
      {
        group: "Backend & CMS",
        note: "Where I started: PHP and WordPress. Node.js in the API routes of my own projects.",
        items: ["Node.js", "WordPress (Flatsome, custom plugins)", "PHP", "cPanel APIs"],
      },
      {
        group: "Tools",
        note: "Figma and Sketch for the UX/UI I own at work. Vitest and Playwright in my own projects.",
        items: ["Git", "Figma", "Sketch", "Vitest", "Playwright", "Agile"],
      },
    ],
  },
  about: {
    label: "About",
    title: "Who I am",
    story: [
      "I'm Phat, a frontend developer in Ho Chi Minh City. I like frontend because I can see the interface I build right away, then think about how to make it easier for people to use.",
      "I started with PHP and WordPress, then moved to React and Next.js. Since 2024 I've been responsible for the frontend and UX/UI of a set of internal tools. The job I remember most is rewriting how tracking IDs are generated, again and again, whenever the customer's requirements changed. It wasn't hard, just a lot of repeating.",
      "Next, I'd like to join a team that ships regularly and grow toward full-stack.",
    ],
  },
  contact: {
    pauseSky: "Pause background",
    playSky: "Play background",
    label: "Contact",
    titleLead: "Open to frontend roles,",
    titleEm: "on-site in Ho Chi Minh City or remote.",
    linkedin: "LinkedIn",
    github: "GitHub",
    download: "Download CV",
    backToTop: "Back to top",
  },
  permission: {
    title: "Permission model",
    example: "Interactive example",
    roleGroup: "Role",
    module: "Module",
    view: "View",
    create: "Create",
    roles: { Viewer: "Viewer", Editor: "Editor", Manager: "Manager" },
    modules: { Brands: "Brands", Customers: "Customers", Reports: "Reports", Expenses: "Expenses" },
    summary: (role, v, total, c) => `${role} can view ${v} of ${total} modules and create in ${c}.`,
    aria: (role, action, module) => `${role}: ${action} ${module}`,
  },
  approval: {
    title: "Expense approval flow",
    example: "Interactive example",
    approved: "Approved",
    pending: "Pending",
    waiting: "Waiting",
    approveAs: (s) => `Approve as ${s}`,
    sendBack: "Send back",
    reset: "Reset",
    request: "Request #1042",
    waitingFor: (s) => `Waiting for ${s}`,
    submitted: (to) => `Request submitted. Notification sent to ${to}.`,
    allApproved: "Approved. Notification sent to the requester.",
    stepApproved: (from, to) => `${from} approved. Notification sent to ${to}.`,
    sentBack: (from, to) => `${from} sent the request back. Notification sent to ${to}.`,
  },
};

const vi: Content = {
  person: { first: "Phát", last: "Hoàng" },
  meta: {
    title: "Phát Hoàng | Frontend Developer",
    description:
      "Frontend Developer tại TP. Hồ Chí Minh. React, Next.js và TypeScript cho hệ thống phân quyền, dashboard dữ liệu lớn và luồng phê duyệt.",
  },
  ui: {
    skip: "Chuyển đến nội dung chính",
    language: "Ngôn ngữ",
    nav: { work: "Dự án", caseStudy: "Nghiên cứu điển hình", about: "Giới thiệu", contact: "Liên hệ", cv: "CV" },
    status: { live: "Đang chạy", progress: "Đang thực hiện", client: "Dự án khách hàng", personal: "Dự án cá nhân" },
    links: { tryDemo: "Dùng thử demo", liveDemo: "Xem demo", source: "Mã nguồn" },
    preloaderLabel: "Phát Hoàng, Frontend Developer",
    preloaderWords: ["Giao diện", "Phân quyền", "Dashboard"],
    pauseScene: "Tạm dừng cảnh",
    playScene: "Phát lại cảnh",
  },
  hero: {
    eyebrow: "Frontend Developer tại TP. Hồ Chí Minh",
    headline:
      "Mình làm Frontend. Gần đây là giao diện cho các hệ thống quản lý nội bộ: phân quyền, dashboard, luồng phê duyệt.",
    summary:
      "Hơn 7 năm làm web, hơn 4 năm với React, Next.js và TypeScript. Mình đang tìm vị trí frontend, làm tại TP. Hồ Chí Minh hoặc từ xa.",
    downloadCv: "Tải CV",
    seeWork: "Xem dự án",
    facts: [
      { value: "7+", label: "năm làm web" },
      { value: "4+", label: "năm làm việc với React và Next.js" },
      { value: "4", label: "hệ thống nội bộ mình phụ trách" },
      { value: "~50", label: "người đang dùng" },
    ],
  },
  work: {
    label: "Dự án",
    title: "Những dự án mình có thể giải thích đến từng chi tiết",
    projects: {
      brandops:
        "Hệ thống quản lý nội bộ cho đội ngũ nhiều thương hiệu, mình tự xây với dữ liệu giả lập. Quyền truy cập theo vai trò được kiểm tra lại ở mỗi request, ticket đi qua chuỗi phê duyệt Lead, Head rồi Finance, còn nhập/xuất CSV sẽ từ chối cả file nếu có lỗi thay vì nhập dở dang.",
      brandlens:
        "Dashboard phân tích 500.000 phiên truy cập giả lập, được xây để luôn mượt: lọc và sắp xếp chạy ở server, bảng phiên được virtualize, và mọi bộ lọc đều nằm trên URL, nên chỉ cần một đường link là mở lại đúng góc nhìn đó.",
      domora:
        "Dashboard quản lý site WordPress trên aaPanel và tạo redirect giữa các domain. Đây là bản demo chạy trên dữ liệu giả lập, không kết nối aaPanel thật. Quyền chia làm ba cấp là admin, leader và SEO, được kiểm tra ở cả giao diện lẫn Server Actions. Redirect hàng loạt bắt đầu từ một danh sách domain dán vào: mỗi dòng được đối chiếu, hiện ra bảng kiểm tra rồi mới thực hiện.",
      tarot:
        "Web app rút bài Tarot, trước đây tên Daily Tarot. Người dùng chọn kiểu trải bài, tự chọn lá từ bộ bài xoè, rồi server stream phần luận giải từ Gemini trả lời đúng câu hỏi của họ. Một lần trải bài chia sẻ được bằng ảnh hoặc bằng đường link không chứa câu hỏi. Route gọi AI có giới hạn lượt, còn test đơn vị và end-to-end chạy trong CI.",
    },
    tries: {
      brandops:
        "Thử: đăng nhập bằng lan@ops.example (mật khẩu demo1234), vai Lead, rồi duyệt một ticket chi phí đang chờ. Sau đó đăng nhập vy@ops.example để xem cùng các màn hình ở chế độ chỉ đọc.",
      brandlens:
        "Thử: lọc theo brand hoặc kênh, sắp xếp bảng phiên theo cột bất kỳ, rồi copy thanh địa chỉ. Đường link mở lại đúng góc nhìn đó.",
      domora:
        "Thử: dùng ô đổi người dùng ở sidebar để chuyển giữa admin, leader và SEO, rồi dán vài domain vào Operations để kiểm tra redirect.",
      tarot:
        "Thử: nhập một câu hỏi, chọn lá từ bộ bài xoè rồi lật bài.",
    },
    alts: {
      brandops: "Màn hình ticket chi phí của BrandOps: mỗi ticket đi từ Lead qua Head đến Finance, có nút Duyệt và Từ chối.",
      brandlens: "Dashboard BrandLens gồm bộ lọc, sáu chỉ số chính, biểu đồ phiên theo ngày và phân tích theo kênh.",
      domora: "Màn hình Operations của Domora: danh sách domain dán vào được đối chiếu với hệ thống trước khi redirect hàng loạt.",
      tarot: "Màn hình chọn bài của Lunisol: bộ bài xoè để người dùng chọn ba lá cho câu hỏi của mình.",
    },
  },
  caseStudy: {
    label: "Nghiên cứu điển hình",
    title: "Một mô hình phân quyền cho bốn hệ thống nội bộ",
    blurb:
      "Mình là frontend developer duy nhất, kiêm luôn UX/UI, của bốn ứng dụng nội bộ liên kết với nhau (SSO, MasterData, Report và CPD), khoảng 50 người dùng.",
    sections: [
      {
        heading: "Vấn đề",
        body: "Mỗi nhóm người có trách nhiệm khác nhau nên cần quyền truy cập khác nhau trên nhiều hệ thống, ví dụ được xem một brand nhưng không được tạo brand. Nếu xây các quy tắc này riêng cho từng ứng dụng, mình sẽ phải bảo trì bốn phiên bản na ná nhau.",
      },
      {
        heading: "Cách làm",
        body: "Mình thiết kế mô hình phân quyền ở mức từng hành động (xem và tạo theo từng module), rồi cùng backend developer chốt cấu trúc dữ liệu và API contract. Sau đó mình triển khai cho cả bốn hệ thống trên nền một SSO trung tâm, gồm xử lý token và session, cùng quản lý người dùng, nhóm và vai trò.",
      },
      {
        heading: "Luồng phê duyệt",
        body: "Ở hệ thống CPD (Cost Per Day), yêu cầu chi phí đi qua luồng phê duyệt nhiều bước. Mỗi bước đều gửi thông báo, và việc một người được làm gì tuỳ vào cả quyền của họ lẫn trạng thái của yêu cầu.",
      },
      {
        heading: "Kết quả",
        body: "Một mô hình phân quyền dùng chung cho mọi hệ thống, và các dashboard gom chi phí, phân công, hiệu quả quảng cáo từ GA4, Ahrefs, Similarweb về một chỗ. Giao diện được sửa dần theo góp ý của các bên liên quan.",
      },
    ],
  },
  skills: {
    label: "Kỹ năng",
    title: "Công nghệ mình hay dùng",
    groups: [
      {
        group: "Frontend",
        note: "Làm hằng ngày trên bốn hệ thống nội bộ, và trong BrandOps, BrandLens, Domora, Lunisol.",
        items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5 / CSS3", "MUI", "Redux", "Context API", "GSAP", "Thiết kế responsive"],
      },
      {
        group: "Dữ liệu & tích hợp",
        note: "Một mô hình phân quyền và luồng phê duyệt dùng chung ở chỗ làm. Trong BrandOps có làm mới token và kiểm tra quyền ở mỗi request.",
        items: ["REST APIs (Axios)", "GraphQL", "Xác thực & phân quyền", "Handsontable", "Trực quan hoá dữ liệu"],
      },
      {
        group: "Backend & CMS",
        note: "Nơi mình bắt đầu: PHP và WordPress. Node.js trong các API route của dự án riêng.",
        items: ["Node.js", "WordPress (Flatsome, plugin tùy chỉnh)", "PHP", "cPanel APIs"],
      },
      {
        group: "Công cụ",
        note: "Figma và Sketch cho phần UX/UI mình phụ trách ở chỗ làm. Vitest và Playwright trong dự án riêng.",
        items: ["Git", "Figma", "Sketch", "Vitest", "Playwright", "Agile"],
      },
    ],
  },
  about: {
    label: "Giới thiệu",
    title: "Đôi nét về mình",
    story: [
      "Mình là Phát, làm frontend ở TP. Hồ Chí Minh. Mình thích làm frontend vì nhìn thấy ngay giao diện mình làm ra, rồi nghĩ cách để người dùng thấy dễ chịu hơn khi dùng trang.",
      "Mình bắt đầu với PHP và WordPress, sau đó chuyển sang React và Next.js. Từ năm 2024 mình phụ trách frontend và UX/UI cho một bộ công cụ nội bộ. Chuyện mình nhớ nhất là sửa đi sửa lại cách tạo tracking ID mỗi khi khách hàng đổi yêu cầu. Không khó, nhưng phải làm lại nhiều lần.",
      "Bước tiếp theo, mình muốn vào một đội phát hành đều đặn và phát triển dần theo hướng full-stack.",
    ],
  },
  contact: {
    pauseSky: "Tạm dừng nền",
    playSky: "Phát lại nền",
    label: "Liên hệ",
    titleLead: "Mình đang tìm vị trí frontend,",
    titleEm: "làm tại TP. Hồ Chí Minh hoặc từ xa.",
    linkedin: "LinkedIn",
    github: "GitHub",
    download: "Tải CV",
    backToTop: "Lên đầu trang",
  },
  permission: {
    title: "Mô hình phân quyền",
    example: "Ví dụ tương tác",
    roleGroup: "Vai trò",
    module: "Module",
    view: "Xem",
    create: "Tạo",
    roles: { Viewer: "Người xem", Editor: "Biên tập", Manager: "Quản lý" },
    modules: { Brands: "Thương hiệu", Customers: "Khách hàng", Reports: "Báo cáo", Expenses: "Chi phí" },
    summary: (role, v, total, c) => `${role}: xem được ${v}/${total} module, tạo được ở ${c} module.`,
    aria: (role, action, module) => `${role}: ${action === "view" ? "xem" : "tạo"} ${module}`,
  },
  approval: {
    title: "Luồng phê duyệt chi phí",
    example: "Ví dụ tương tác",
    approved: "Đã duyệt",
    pending: "Đang chờ duyệt",
    waiting: "Chưa tới lượt",
    approveAs: (s) => `Duyệt với vai trò ${s}`,
    sendBack: "Trả lại",
    reset: "Đặt lại",
    request: "Yêu cầu #1042",
    waitingFor: (s) => `Chờ ${s} duyệt`,
    submitted: (to) => `Yêu cầu đã được gửi. Thông báo đã tới ${to}.`,
    allApproved: "Đã duyệt xong. Người yêu cầu đã nhận được thông báo.",
    stepApproved: (from, to) => `${from} đã duyệt. Thông báo đã tới ${to}.`,
    sentBack: (from, to) => `${from} đã trả yêu cầu lại. Thông báo đã tới ${to}.`,
  },
};

export const content: Record<Lang, Content> = { en, vi };
