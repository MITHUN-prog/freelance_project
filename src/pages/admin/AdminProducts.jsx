import { useMemo, useState } from 'react';
import { ImagePlus, Minus, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import Modal from '../../components/Modal';
import ProductImage from '../../components/ProductImage';
import { ALL_SIZES, CATEGORIES } from '../../config';
import { PATTERNS } from '../../data/products';
import { discountPct, inr } from '../../lib/format';
import { fileToDataUrl } from '../../lib/image';

const EMPTY = {
  name: '',
  category: 'nighties',
  fabric: '',
  description: '',
  mrp: '',
  price: '',
  stock: 10,
  sizes: [],
  colors: [{ name: 'Rose Pink', hex: '#D9798F' }],
  pattern: 'floral',
  accent: '#FFF4E3',
  isNew: true,
  isBest: false,
  images: [],
};

function ProductForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(() => ({ ...EMPTY, ...initial, mrp: initial?.mrp ?? '', price: initial?.price ?? '' }));
  const [err, setErr] = useState({});
  const [colorName, setColorName] = useState('');
  const [colorHex, setColorHex] = useState('#7B1636');
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));

  const catSizes = CATEGORIES.find((c) => c.slug === f.category)?.sizes || ALL_SIZES;
  const toggleSize = (s) => set('sizes', f.sizes.includes(s) ? f.sizes.filter((x) => x !== s) : [...f.sizes, s]);

  const upload = async (e) => {
    const files = [...e.target.files].slice(0, 4 - f.images.length);
    if (!files.length) return;
    setBusy(true);
    try {
      const urls = await Promise.all(files.map((x) => fileToDataUrl(x)));
      set('images', [...f.images, ...urls]);
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const addColor = () => {
    if (!colorName.trim()) return;
    set('colors', [...f.colors, { name: colorName.trim(), hex: colorHex }]);
    setColorName('');
  };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 3) er.name = 'Enter a product name';
    if (!f.fabric.trim()) er.fabric = 'Enter fabric type';
    if (!(+f.mrp > 0)) er.mrp = 'Enter original price';
    if (!(+f.price > 0)) er.price = 'Enter selling price';
    else if (+f.price > +f.mrp) er.price = 'Must not exceed original price';
    if (!f.sizes.length) er.sizes = 'Select at least one size';
    if (!f.colors.length) er.colors = 'Add at least one colour';
    setErr(er);
    if (Object.keys(er).length) return;
    onSave({
      ...f,
      name: f.name.trim(),
      fabric: f.fabric.trim(),
      description: f.description.trim() || `${f.name.trim()} in ${f.fabric.trim()}.`,
      mrp: +f.mrp,
      price: +f.price,
      stock: Math.max(0, parseInt(f.stock, 10) || 0),
      bg: CATEGORIES.find((c) => c.slug === f.category)?.bg,
      sizes: ALL_SIZES.filter((s) => f.sizes.includes(s)),
    });
  };

  const E = ({ k }) => (err[k] ? <p className="mt-1 text-xs font-medium text-red-600">{err[k]}</p> : null);

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label">Product name *</label>
          <input className="input" value={f.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Rose Bloom Cotton Nighty" />
          <E k="name" />
        </div>
        <div>
          <label className="label">Category *</label>
          <select className="input" value={f.category} onChange={(e) => { set('category', e.target.value); set('sizes', f.sizes.filter((s) => (CATEGORIES.find((c) => c.slug === e.target.value)?.sizes || []).includes(s))); }}>
            {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Fabric *</label>
          <input className="input" list="fabrics" value={f.fabric} onChange={(e) => set('fabric', e.target.value)} placeholder="e.g. Pure Cotton" />
          <datalist id="fabrics">
            {['Pure Cotton', 'Soft Cotton', 'Cotton Blend', 'Muslin Cotton', 'Rayon', 'Georgette', 'Crepe', 'Satin Blend', 'Viscose'].map((x) => <option key={x} value={x} />)}
          </datalist>
          <E k="fabric" />
        </div>
        <div>
          <label className="label">Original price (₹) *</label>
          <input type="number" min="0" className="input" value={f.mrp} onChange={(e) => set('mrp', e.target.value)} />
          <E k="mrp" />
        </div>
        <div>
          <label className="label">Selling price (₹) *</label>
          <input type="number" min="0" className="input" value={f.price} onChange={(e) => set('price', e.target.value)} />
          <E k="price" />
          {+f.mrp > +f.price && +f.price > 0 && <p className="mt-1 text-xs font-semibold text-emerald-700">{discountPct(+f.mrp, +f.price)}% discount</p>}
        </div>
        <div>
          <label className="label">Stock quantity</label>
          <input type="number" min="0" className="input" value={f.stock} onChange={(e) => set('stock', e.target.value)} />
        </div>
        <div>
          <label className="label">Print pattern (illustration)</label>
          <select className="input capitalize" value={f.pattern} onChange={(e) => set('pattern', e.target.value)}>
            {PATTERNS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="label">Sizes * <span className="normal-case tracking-normal text-ink/40">(category sizes shown first)</span></label>
        <div className="flex flex-wrap gap-2">
          {[...new Set([...catSizes, ...ALL_SIZES])].map((s) => (
            <button type="button" key={s} onClick={() => toggleSize(s)} className={`chip ${f.sizes.includes(s) ? 'chip-active' : ''}`}>{s}</button>
          ))}
        </div>
        <E k="sizes" />
      </div>

      <div>
        <label className="label">Colours *</label>
        <div className="mb-3 flex flex-wrap gap-2">
          {f.colors.map((c, i) => (
            <span key={i} className="inline-flex items-center gap-2 rounded-full border border-sand bg-white py-1 pl-1.5 pr-2 text-xs font-medium">
              <span className="h-5 w-5 rounded-full border border-black/10" style={{ background: c.hex }} /> {c.name}
              <button type="button" aria-label="Remove colour" onClick={() => set('colors', f.colors.filter((_, k) => k !== i))} className="text-ink/40 hover:text-red-600"><X size={13} /></button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input type="color" value={colorHex} onChange={(e) => setColorHex(e.target.value)} className="h-11 w-14 cursor-pointer rounded-xl border border-sand bg-white p-1" aria-label="Pick colour" />
          <input className="input" value={colorName} onChange={(e) => setColorName(e.target.value)} placeholder="Colour name, e.g. Teal" onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addColor())} />
          <button type="button" onClick={addColor} className="btn-outline btn-sm shrink-0">Add</button>
        </div>
        <E k="colors" />
      </div>

      <div>
        <label className="label">Description</label>
        <textarea rows={3} className="input resize-none" value={f.description} onChange={(e) => set('description', e.target.value)} placeholder="Describe the fabric, fit and occasion…" />
      </div>

      <div>
        <label className="label">Product images <span className="normal-case tracking-normal text-ink/40">(up to 4 · optional — illustrated artwork is used if none)</span></label>
        <div className="flex flex-wrap gap-3">
          {f.images.map((src, i) => (
            <div key={i} className="group relative h-28 w-24 overflow-hidden rounded-xl border border-sand">
              <img src={src} alt="" className="h-full w-full object-cover" />
              <button type="button" aria-label="Remove image" onClick={() => set('images', f.images.filter((_, k) => k !== i))} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100">
                <X size={13} />
              </button>
            </div>
          ))}
          {f.images.length < 4 && (
            <label className="grid h-28 w-24 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-sand text-center text-xs text-ink/50 transition hover:border-maroon-400 hover:text-maroon-700">
              <input type="file" accept="image/*" multiple className="hidden" onChange={upload} />
              <span><ImagePlus size={22} className="mx-auto mb-1" />{busy ? 'Processing…' : 'Upload'}</span>
            </label>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-6 text-sm">
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-maroon-700" checked={f.isNew} onChange={(e) => set('isNew', e.target.checked)} /> Show in New Arrivals</label>
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-maroon-700" checked={f.isBest} onChange={(e) => set('isBest', e.target.checked)} /> Mark as Best Seller</label>
      </div>

      <div className="flex justify-end gap-3 border-t border-sand pt-5">
        <button type="button" onClick={onCancel} className="btn-ghost">Cancel</button>
        <button className="btn-primary">{initial?.id ? 'Save Changes' : 'Add Product'}</button>
      </div>
    </form>
  );
}

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [editing, setEditing] = useState(null); // product | 'new' | null
  const [del, setDel] = useState(null);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return products.filter((p) => (cat === 'all' || p.category === cat) && (!s || p.name.toLowerCase().includes(s) || p.fabric.toLowerCase().includes(s)));
  }, [products, q, cat]);

  const save = (data) => {
    if (editing?.id) updateProduct(editing.id, data);
    else addProduct(data);
    setEditing(null);
  };

  return (
    <div className="space-y-5">
      <div className="card flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-sm">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" className="input !pl-11" />
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {[{ slug: 'all', name: 'All' }, ...CATEGORIES].map((c) => (
              <button key={c.slug} onClick={() => setCat(c.slug)} className={`chip whitespace-nowrap ${cat === c.slug ? 'chip-active' : ''}`}>{c.name}</button>
            ))}
          </div>
        </div>
        <button onClick={() => setEditing('new')} className="btn-primary btn-sm shrink-0"><Plus size={15} /> Add Product</button>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-beige/60 text-xs uppercase tracking-wider text-ink/55">
              <tr>
                <th className="px-6 py-3.5">Product</th>
                <th className="px-3 py-3.5">Category</th>
                <th className="px-3 py-3.5">Sizes</th>
                <th className="px-3 py-3.5">Price</th>
                <th className="px-3 py-3.5">Stock</th>
                <th className="px-3 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand/60">
              {list.map((p) => (
                <tr key={p.id} className="hover:bg-cream">
                  <td className="px-6 py-3">
                    <span className="flex items-center gap-3">
                      <span className="h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-beige"><ProductImage product={p} /></span>
                      <span>
                        <b className="line-clamp-1 text-maroon-900">{p.name}</b>
                        <span className="text-xs text-ink/50">{p.fabric}</span>
                      </span>
                    </span>
                  </td>
                  <td className="px-3 py-3 capitalize text-ink/70">{p.category.replace('-', ' ')}</td>
                  <td className="px-3 py-3 text-xs text-ink/70">{p.sizes.join(', ')}</td>
                  <td className="px-3 py-3">
                    <b className="text-maroon-700">{inr(p.price)}</b>
                    <span className="block text-xs text-ink/40 line-through">{inr(p.mrp)}</span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="inline-flex items-center rounded-full border border-sand bg-white">
                      <button aria-label="Decrease stock" onClick={() => updateProduct(p.id, { stock: Math.max(0, p.stock - 1) }, true)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-maroon-50"><Minus size={13} /></button>
                      <span className={`w-9 text-center text-sm font-bold ${p.stock === 0 ? 'text-red-600' : p.stock < 10 ? 'text-amber-600' : 'text-ink'}`}>{p.stock}</span>
                      <button aria-label="Increase stock" onClick={() => updateProduct(p.id, { stock: p.stock + 1 }, true)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-maroon-50"><Plus size={13} /></button>
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="flex justify-end gap-1.5">
                      <button onClick={() => setEditing(p)} aria-label="Edit" className="grid h-9 w-9 place-items-center rounded-full text-maroon-700 hover:bg-maroon-50"><Pencil size={16} /></button>
                      <button onClick={() => setDel(p)} aria-label="Delete" className="grid h-9 w-9 place-items-center rounded-full text-red-600 hover:bg-red-50"><Trash2 size={16} /></button>
                    </span>
                  </td>
                </tr>
              ))}
              {!list.length && <tr><td colSpan={6} className="px-6 py-16 text-center text-ink/50">No products found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? 'Edit Product' : 'Add New Product'} wide>
        {editing && <ProductForm key={editing.id || 'new'} initial={editing === 'new' ? null : editing} onSave={save} onCancel={() => setEditing(null)} />}
      </Modal>

      <Modal open={!!del} onClose={() => setDel(null)} title="Delete product?">
        <p className="text-sm text-ink/70">
          “<b>{del?.name}</b>” will be removed from the store. Existing orders keep their records. This can’t be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={() => setDel(null)} className="btn-ghost">Cancel</button>
          <button onClick={() => { deleteProduct(del.id); setDel(null); }} className="btn bg-red-600 text-white hover:bg-red-700">Delete</button>
        </div>
      </Modal>
    </div>
  );
}
