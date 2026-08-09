import type { Review } from "../types";

function u(id: string): string {
  return `https://images.unsplash.com/photo-${id}?w=200&h=200&fit=crop`;
}

export const reviews: Review[] = [
  { id: "r1", productId: "p1", userName: "Алексей К.", rating: 5, text: "Отличный телефон! Камера впечатляет, батареи хватает на два дня. Титан ощущается премиально.", createdAt: "2026-06-10", status: "approved", image: u("1511707171634-5f897ff02aa9") },
  { id: "r2", productId: "p1", userName: "Мария С.", rating: 5, text: "Долго выбирала между iPhone и Samsung, не пожалела. Экран шикарный.", createdAt: "2026-06-08", status: "approved" },
  { id: "r3", productId: "p1", userName: "Дмитрий В.", rating: 4, text: "Хороший аппарат, но цена кусается. За эти деньги ожидал зарядку в комплекте.", createdAt: "2026-06-05", status: "approved" },
  { id: "r4", productId: "p3", userName: "Иван П.", rating: 5, text: "MacBook Air M3 — зверь. Работает бесшумно, нагревается минимально. Для работы идеален.", createdAt: "2026-05-01", status: "approved" },
  { id: "r5", productId: "p3", userName: "Елена К.", rating: 5, text: "Лёгкий, компактный, мощный. Лучший ноутбук для учёбы и работы.", createdAt: "2026-04-28", status: "approved", image: u("1596755094514-f87e34085b2c") },
  { id: "r6", productId: "p5", userName: "Сергей Н.", rating: 5, text: "Лучшее шумоподавление, которое я пробовал. В самолёте — must have.", createdAt: "2026-03-15", status: "approved" },
  { id: "r7", productId: "p5", userName: "Анна М.", rating: 4, text: "Отличные наушники, но дороговато. Звук чистый, шумодав работает отлично.", createdAt: "2026-03-10", status: "approved" },
  { id: "r8", productId: "p9", userName: "Максим Л.", rating: 5, text: "Кроссовки удобные, бегаю в них каждый день. Амортизация отличная.", createdAt: "2026-04-01", status: "approved" },
  { id: "r9", productId: "p12", userName: "Ольга Р.", rating: 5, text: "Подарочное издание — мечта любого фаната. Качество печати отличное.", createdAt: "2026-06-15", status: "approved" },
  { id: "r10", productId: "p12", userName: "Николай Д.", rating: 4, text: "Отличный набор, но коробка пришла слегка помятой.", createdAt: "2026-06-12", status: "approved" },
  { id: "r11", productId: "p6", userName: "Татьяна В.", rating: 5, text: "Лучшие беспроводные наушники. В экосистеме Apple работают идеально.", createdAt: "2026-02-20", status: "approved" },
  { id: "r12", productId: "p2", userName: "Владимир Г.", rating: 4, text: "Мощный телефон. S Pen пригождается чаще, чем думал. AI-функции пока сыроваты.", createdAt: "2026-05-25", status: "approved" },
  { id: "r13", productId: "p16", userName: "Артём К.", rating: 5, text: "Часы для настоящих приключений. Батареи хватает на 3 дня активного использования.", createdAt: "2026-06-01", status: "approved" },
  { id: "r14", productId: "p7", userName: "Юлия С.", rating: 4, text: "Куртка качественная, кожа мягкая. Сидит отлично. Размер в размер.", createdAt: "2026-05-15", status: "approved" },
  { id: "r15", productId: "p22", userName: "Павел И.", rating: 5, text: "Отличный рюкзак. Ноутбук 15 дюймов влезает, карманов много.", createdAt: "2026-05-20", status: "approved" },
  { id: "r16", productId: "p1", userName: "Константин М.", rating: 3, text: "Ожидал большего. За такие деньги можно было бы добавить зарядное устройство в комплект.", createdAt: "2026-06-18", status: "pending" },
  { id: "r17", productId: "p3", userName: "Алина К.", rating: 4, text: "Хороший ноутбук, но 256 ГБ маловато. Пришлось докупать внешний диск.", createdAt: "2026-05-10", status: "pending", image: u("1526170375885-4d8ecf77b99f") },
  { id: "r18", productId: "p9", userName: "Денис С.", rating: 2, text: "Кроссовки быстро износились. Через месяц появились потёртости.", createdAt: "2026-04-15", status: "pending" },
];
