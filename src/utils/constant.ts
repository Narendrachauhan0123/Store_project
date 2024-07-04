export const CATEGORY_RESPONSIVE_CAROUSEL = {
  300: {
    slidesPerView: 3,
    slidesPerGroup: 3,
    spaceBetween: 4,
  },
  768: {
    slidesPerView: 5,
    slidesPerGroup: 5,
    spaceBetween: 20,
  },
  992: {
    slidesPerView: 6,
    slidesPerGroup: 6,
    spaceBetween: 40,
  },
  1200: {
    slidesPerView: 6,
    slidesPerGroup: 6,
    spaceBetween: 35,
  },
  1401: {
    slidesPerView: 7,
    slidesPerGroup: 7,
    spaceBetween: 40,
  },
  1601: {
    slidesPerView: 8,
    slidesPerGroup: 8,
    spaceBetween: 50,
  },
  1800: {
    slidesPerView: 8,
    slidesPerGroup: 8,
    spaceBetween: 40,
  },
};

export const BOOK_DETAIL_RESPONSIVE_CAROUSEL = {
  576: {
    slidesPerView: 2,
    spaceBetween: 10,
  },
  768: {
    slidesPerView: 3,
    spaceBetween: 20,
  },
  992: {
    slidesPerView: 3,
    spaceBetween: 30,
  },
  1200: {
    slidesPerView: 3,
    spaceBetween: 35,
  },
  1401: {
    slidesPerView: 3,
    spaceBetween: 40,
  },
  1601: {
    slidesPerView: 4,
    spaceBetween: 50,
  },
  1800: {
    slidesPerView: 4,
    spaceBetween: 50,
  },
};

export const CART_ADDRESS_RESPONSIVE_CAROUSEL = {
  300: {
    slidesPerView: 1,
    spaceBetween: 10,
  },

  1200: {
    slidesPerView: 2,
    spaceBetween: 40,
  },
};

export const BOOK_SECTION_RESPONSIVE_CAROUSEL = {
  300: {
    slidesPerView: 2,
    spaceBetween: 15,
  },
  768: {
    slidesPerView: 3,
    spaceBetween: 20,
  },
  992: {
    slidesPerView: 4,
    spaceBetween: 20,
  },
  1200: {
    slidesPerView: 5,
    spaceBetween: 20,
  },
};

export const MULTI_IMAGE_RESPONSIVE_CAROUSEL = {
  768: {
    slidesPerView: 4,
    slidesPerGroup: 4,
    spaceBetween: 10,
  },
  1200: {
    slidesPerView: 3,
    slidesPerGroup: 3,
    spaceBetween: 10,
  },
};

export const LOGOUT_MENU = [
  { name: "Shop", link: "/shop" },
  { name: "Cart", link: "/cart" },
  { name: "Login", link: "#" },
  
];

export const ORDER_STATUS = [
  { name: "All", value: "" },
  { name: "PENDING", value: 0 },
  { name: "CONFIRMED", value: 1 },
  { name: "ON THE WAY", value: 2 },
  { name: "CANCELED", value: 3 },
  { name: "REJECTED", value: 4 },
  { name: "RETURN", value: 5 },
  { name: "DELIVERED", value: 10 },
];

export const ORDER_PAYMENT_STATUS = [
  { name: "All", value: "" },
  { name: "CREATED", value: 0 },
  { name: "PAID", value: 1 },
  { name: "FAILED", value: 2 },
  { name: "UNPAID", value: 3 },
  { name: "ATTEMPT", value: 4 },
];

export const ORDER_TIME = [
  { name: "Anytime", link: "" },
  { name: "Last 30 days", link: "" },
  { name: "Last 6 months", link: "" },
  { name: "Last year", link: "" },
];
export const LANGUAGE = [
  { name: "Hindi", link: "" },
  { name: "English", link: "" },
];

export const SORT_BY = [
  { name: "Latest", link: "", value: "newest" },
  { name: "Popularity", link: "", value: "top_rated" },
  { name: "Price High to Low", link: "", value: "price_high_to_low" },
  { name: "Price Low to High", link: "", value: "price_low_to_high" },
];

export const VALIDATOR = {
  name: {
    required: "Please input your name!",
    minLength: { value: 3, message: "Please enter at least 3 characters." },
    pattern: {
      value: /^[A-Za-z\s]+$/,
      message: "Please enter only letters in the name field.",
    },
  },
  phone: {
    required: "Please input your phone number!",
    pattern: {
      value: /^[0-9]{10}$/,
      message: "Please enter a 10-digit phone number.",
    },
  },
  otp: {
    required: "Please input correct OTP number!",
    pattern: {
      value: /^[0-9]{4}$/,
      message: "Please input a 4-digit OTP",
    },
  },
  email: {
    required: "Please input your email address!",
    pattern: {
      value: /^[a-zA-Z][a-zA-Z0-9.]*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      message: "Please enter a valid email address.",
    },
  },
  country: { required: "Country is required!" },
  country_code: {
    required: "Country Code is required!",
  },
  password: {
    required: "Password is required!",
    minLength: {
      value: 6,
      message: "Password must be at least 6 characters long.",
    },
  },
  address: { required: "Street address is required!" },
  city: { required: "City is required!" },
  state: { required: "State is required!" },
  zip_code: {
    required: "ZIP Code is required!",
    pattern: {
      value: /^\d{6}$/,
      message: "ZIP Code must be a 6-digit number.",
    },
  },
};

export const SWIPER_BREAKPOINT = {
  576: {
    slidesPerView: 2.5,
    spaceBetween: "10",
  },
  768: {
    slidesPerView: 5.5,
    spaceBetween: "20",
  },
  992: {
    slidesPerView: 4.5,
    spaceBetween: "30",
  },
  1200: {
    slidesPerView: 5.5,
    spaceBetween: "35",
  },
  1401: {
    slidesPerView: 6,
    spaceBetween: "40",
  },
};

export const Exams = [
  { label: "UPSC", link: "/" },
  { label: "Khan sir courses", link: "/" },
  { label: "SSC", link: "/" },
  { label: "Defence", link: "/" },
  { label: "Police", link: "/" },
  { label: "UP Exam", link: "/" },
  { label: "Bihar Exam", link: "/" },
  { label: "Teaching Exam", link: "/" },
  { label: "Banking Exam", link: "/" },
  { label: "MP Exam", link: "/" },
  { label: "English Foundation", link: "/" },
];

export const USEFULL_LINKS = [
  {
    name: " Khan Global Studies - Android APP",
    link: "https://play.google.com/store/apps/details?id=xyz.penpencil.khansirofficial&hl=en&gl=US&utm_source=web&utm_medium=bigradar&utm_campaign=br_web",
  },
  {
    name: " Khan Global Studies - IOS APP",
    link: "https://apps.apple.com/in/app/khan-global-studies/id6446599376",
  },
  {
    name: "User Dashboard",
    link: "https://app.khanglobalstudies.com",
  },
  {
    name: "Daily Current Affairs",
    link: "https://currentaffairs.khanglobalstudies.com/",
  },
];

export const SUPPORTS = [
  {
    name: "Privacy Policy",
    link: "/privacy-policy",
  },
  {
    name: "Terms & Conditions",
    link: "/terms-and-conditions",
  },
  {
    name: "Shipping Policy",
    link: "/shipping-policy",
  },
  {
    name: "Contact Us",
    link: "/shipping-policy",
  },
  {
    name: "Shop By Category",
    link: "/categories",
  },
];

export const CATEGORIES = [
  {
    name: "UPSC",
    link: "/shop/upsc?page=1",
  },
  {
    name: "Khan Sir Courses",
    link: "/shop/khan-sir-courses?page=1",
  },
  {
    name: "SSC",
    link: "/shop/ssc-exam?page=1",
  },
  {
    name: "Defence",
    link: "/shop/other-defence-exams?page=1",
  },
  {
    name: "Police",
    link: "/shop/other-police-exams?page=1",
  },
  {
    name: "UP Exam",
    link: "/shop/other-up-exams?page=1",
  },
  {
    name: "Bihar Exam",
    link: "/shop/other-bihar-exams?page=1",
  },
  {
    name: "Teaching Exam",
    link: "/shop/other-teaching-exams?page=1",
  },
  {
    name: "Banking Exam",
    link: "/shop/other-banking-exams?page=1",
  },
  {
    name: "MP Exam",
    link: "/shop/mp-exam?page=1",
  },
  {
    name: "English Foundation",
    link: "/shop/english-foundation?page=1",
  },
];

export const KNOW_US = [
  {
    name: "About Us",
    link: "https://khanglobalstudies.com/about-us",
  },
  {
    name: "Contact Us",
    link: "https://khanglobalstudies.com/contact",
  },
  {
    name: "Enquiry",
    link: "https://khanglobalstudies.com/contact",
  },
  {
    name: "Career",
    link: "https://khanglobalstudies.com/career",
  },
  {
    name: "Blog",
    link: "https://khanglobalstudies.com/blog",
  },
];

export const Center = [
  {
    name: "Delhi",
  },
  {
    name: "Patna",
  },
  {
    name: "Dehradun",
  },
  {
    name: "View All",
  },
];

export const RATING = [
  { star: 5, rating: 100, fill: true },
  { star: 4, rating: 80, fill: true },
  { star: 3, rating: 60, fill: false },
  { star: 2, rating: 40, fill: false },
  { star: 1, rating: 20, fill: false },
];

export const FAQS = [
  {
    name: "Shipping Policy",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit eaque dolore aspernatur soluta ut neque iure quod possimus dolorem quia. Ex dicta voluptatem ab ullam iusto sapiente incidunt rerum natus!",
  },
  {
    name: "Cancellation Policy",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit",
  },
  { name: "Return Policy", text: "helooow product" },
  { name: "Refund Policy", text: "have a nice day" },
];

export const NOTIFICATIONS = [
  {
    notification:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat doloremque fuga ipsum quos, natus quia voluptatibus! Ipsam Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
    date: "February 1, 2024",
  },
  {
    notification:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat doloremque fuga ipsum quos, natus quia voluptatibus! Ipsam Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
    date: "February 1, 2024",
  },
  {
    notification:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat doloremque fuga ipsum quos, natus quia voluptatibus! Ipsam Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
    date: "February 1, 2024",
  },
  {
    notification:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat doloremque fuga ipsum quos, natus quia voluptatibus! Ipsam Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
    date: "February 1, 2024",
  },
];

export const POPULAR_SEARCHES = [
  {
    name: "Khan Sir Courses",
    link: "https://khanglobalstudies.com/explore/khan-sir-courses",
  },
  {
    name: "UPSC and State PSC Course",
    link: "https://khanglobalstudies.com/explore/upsc-state-psc",
  },
  {
    name: "NEET, JEE and CUET Exam Course",
    link: "https://khanglobalstudies.com/explore/neet-jee-cuet-exam",
  },
  {
    name: "UPSC Current Affairs",
    link: "https://khanglobalstudies.com/current-affairs",
  },
  {
    name: "Daily Current Affairs",
    link: "https://currentaffairs.khanglobalstudies.com/",
  },
  {
    name: "KGS All Courses",
    link: "https://khanglobalstudies.com/courses",
  },
  {
    name: "Khan Sir Books",
    link: "https://store.khanglobalstudies.com/shop?categories=khan-sir-books",
  },
  {
    name: "UPSC Monthly Current Affairs Magazine",
    link: "https://store.khanglobalstudies.com/shop?categories=upsc-monthly-current-affairs-magazine",
  },
  {
    name: "UPSC Books",
    link: "https://store.khanglobalstudies.com/shop?categories=upsc-books",
  },
  {
    name: "BPSC Preparation Books",
    link: "https://store.khanglobalstudies.com/shop?categories=bihar-exams-books",
  },
  {
    name: "NEET Books",
    link: "https://store.khanglobalstudies.com/shop?categories=neet-exams-books",
  },
  {
    name: "CUET Books",
    link: "https://store.khanglobalstudies.com/shop?categories=cuet-exams-books",
  },
  {
    name: "Railway Preparation Exam Books",
    link: "https://store.khanglobalstudies.com/shop?categories=rrb-exams-books",
  },
  {
    name: "SSC Preparation Books",
    link: "https://store.khanglobalstudies.com/shop?categories=ssc-books",
  },
  {
    name: "Gate Exam Books",
    link: "https://store.khanglobalstudies.com/shop?categories=gate-books",
  },
  {
    name: "Teaching Exam Preparation Books",
    link: "https://store.khanglobalstudies.com/shop?categories=teaching-exams-book",
  },
  {
    name: "Banking Exam Preparation Books",
    link: "https://store.khanglobalstudies.com/shop?categories=banking-exams",
  },
  {
    name: "Police Exam Books",
    link: "https://store.khanglobalstudies.com/shop?categories=police-exams-books",
  },
  {
    name: "MPPSC Exam Books",
    link: "https://store.khanglobalstudies.com/shop?categories=mpsc-exam-books",
  },
  {
    name: "State PSC Exam Books",
    link: "https://store.khanglobalstudies.com/shop?categories=state-psc-books",
  },
  {
    name: "NCERT Books",
    link: "https://store.khanglobalstudies.com/shop?categories=state-psc-books",
  },
];
