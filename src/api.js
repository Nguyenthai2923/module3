export const API_BASE = 'http://localhost:3000';

export async function apiGet(path) {
    const res = await fetch(API_BASE + path);
    if (!res.ok) throw new Error('Network response was not ok');
    return res.json();
  }
  export async function apiPost(path, body) {
    const res = await fetch(API_BASE + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Network response was not ok');
    return res.json();
  }
  export async function apiPut(path, body) {
    const res = await fetch(API_BASE + path, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Network response was not ok');
    return res.json();
  }
  export async function apiDelete(path) {
    const res = await fetch(API_BASE + path, { method: 'DELETE' });
    if (!res.ok) throw new Error('Network response was not ok');
    return res.text();
  }
  
  export function formatPrice(v) {
    if (v === undefined || v === null) return '';
    const n = Number(v);
    if (Number.isNaN(n)) return v;
    return n.toLocaleString('vi-VN') + ' đ';
  }