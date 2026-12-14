
import { useState, useEffect } from "react";
import {
  HeartPulse, Activity, Weight, Plus,
  Trash2, Pencil, CalendarDays
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";
import "./App.css";

const emptyForm = () => ({
  date: new Date().toLocaleDateString("en-CA"),
  systolic: "",
  diastolic: "",
  pulse: "",
  weight: ""
});

function App() {
  const [records, setRecords] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("healthtrack")) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("healthtrack", JSON.stringify(records));
  }, [records]);

  const sortedRecords = [...records].sort(
    (a, b) => a.date.localeCompare(b.date)
  );

  const latest = sortedRecords.at(-1);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const record = {
      id: editingId ?? crypto.randomUUID(),
      date: form.date,
      systolic: Number(form.systolic),
      diastolic: Number(form.diastolic),
      pulse: Number(form.pulse),
      weight: Number(form.weight)
    };

    if (record.systolic <= record.diastolic) {
      alert("Sistolik değer diyastolik değerden büyük olmalıdır.");
      return;
    }

    setRecords(previous =>
      editingId
        ? previous.map(r => r.id === editingId ? record : r)
        : [...previous, record]
    );

    setForm(emptyForm());
    setEditingId(null);
  }

  function deleteRecord(id) {
    if (window.confirm("Bu kayıt silinsin mi?")) {
      setRecords(previous => previous.filter(r => r.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm());
      }
    }
  }

  function editRecord(record) {
    setForm(record);
    setEditingId(record.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <HeartPulse size={36} />
          <div>
            <h1>HealthTrack</h1>
            <p>Kişisel Sağlık Takip Paneli</p>
          </div>
        </div>
        <span className="header-badge">Sağlık Günlüğüm</span>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Sağlık ölçümlerinizi takip edin</h2>
          <p>Günlük ölçümlerinizi kaydedin ve değişimleri inceleyin.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <HeartPulse className="red" />
            <p>Son Tansiyon</p>
            <h2>
              {latest
                ? `${latest.systolic}/${latest.diastolic}`
                : "—"}
            </h2>
            <span>mmHg</span>
          </div>

          <div className="stat-card">
            <Activity className="green" />
            <p>Son Nabız</p>
            <h2>{latest?.pulse ?? "—"}</h2>
            <span>bpm</span>
          </div>

          <div className="stat-card">
            <Weight className="blue" />
            <p>Son Kilo</p>
            <h2>{latest?.weight ?? "—"}</h2>
            <span>kg</span>
          </div>

          <div className="stat-card">
            <CalendarDays className="purple" />
            <p>Toplam Kayıt</p>
            <h2>{records.length}</h2>
            <span>ölçüm</span>
          </div>
        </section>

        <section className="panel">
          <h2>{editingId ? "Kaydı Düzenle" : "Yeni Ölçüm Ekle"}</h2>

          <form onSubmit={handleSubmit} className="measurement-form">
            <label>
              Tarih
              <input type="date" name="date"
                value={form.date} onChange={handleChange} required />
            </label>

            <label>
              Sistolik Tansiyon
              <input type="number" name="systolic"
                min="1" max="300" placeholder="120"
                value={form.systolic} onChange={handleChange} required />
            </label>

            <label>
              Diyastolik Tansiyon
              <input type="number" name="diastolic"
                min="1" max="250" placeholder="80"
                value={form.diastolic} onChange={handleChange} required />
            </label>

            <label>
              Nabız (bpm)
              <input type="number" name="pulse"
                min="1" max="300" placeholder="72"
                value={form.pulse} onChange={handleChange} required />
            </label>

            <label>
              Kilo (kg)
              <input type="number" name="weight"
                min="1" max="500" step="0.1" placeholder="75"
                value={form.weight} onChange={handleChange} required />
            </label>

            <button type="submit" className="primary-btn">
              <Plus size={18} />
              {editingId ? "Güncelle" : "Kaydet"}
            </button>

            {editingId && (
              <button type="button" onClick={() => {
                setEditingId(null);
                setForm(emptyForm());
              }}>
                İptal
              </button>
            )}
          </form>
        </section>

        <section className="charts">
          {[
            {
              title: "Tansiyon Takibi",
              lines: [
                ["systolic", "Sistolik", "#ef4444"],
                ["diastolic", "Diyastolik", "#f59e0b"]
              ]
            },
            {
              title: "Nabız Takibi",
              lines: [["pulse", "Nabız", "#10b981"]]
            },
            {
              title: "Kilo Takibi",
              lines: [["weight", "Kilo", "#3b82f6"]]
            }
          ].map(chart => (
            <div className="panel chart-card" key={chart.title}>
              <h2>{chart.title}</h2>
              {records.length === 0 ? (
                <p className="empty">Henüz ölçüm kaydı yok.</p>
              ) : (
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={sortedRecords}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={["auto", "auto"]} />
                    <Tooltip />
                    <Legend />
                    {chart.lines.map(([key, name, color]) => (
                      <Line key={key} type="monotone"
                        dataKey={key} name={name}
                        stroke={color} strokeWidth={3} />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          ))}
        </section>

        <section className="panel">
          <h2>Ölçüm Geçmişi</h2>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Tarih</th>
                  <th>Tansiyon</th>
                  <th>Nabız</th>
                  <th>Kilo</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {[...sortedRecords].reverse().map(record => (
                  <tr key={record.id}>
                    <td>{record.date}</td>
                    <td>{record.systolic}/{record.diastolic}</td>
                    <td>{record.pulse} bpm</td>
                    <td>{record.weight} kg</td>
                    <td className="actions">
                      <button title="Düzenle"
                        onClick={() => editRecord(record)}>
                        <Pencil size={17} />
                      </button>
                      <button title="Sil"
                        onClick={() => deleteRecord(record.id)}>
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
                {records.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty">
                      Henüz kayıt bulunmuyor.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>
          <p>HealthTrack — Ehab Ramahi | 2026</p>
          <p>Eğitim amaçlı geliştirilmiştir. Tıbbi teşhis aracı değildir.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
