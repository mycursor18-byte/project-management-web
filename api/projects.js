import { db, ensureSchema } from "./_db.js";

export default async function handler(req, res) {
  try {
    await ensureSchema();
    if (req.method === 'GET') {
      const rows = await db.execute(`select * from projects order by id desc`);
      return res.status(200).json(rows.rows);
    }
    if (req.method === 'POST') {
      const p = req.body || {};
      const id = Date.now();
      await db.execute({
        sql: `insert into projects (
          id, sr_no, load_type, country, project_name, priority, app, dashboard, status, date, start_date, end_date, manager, remark, updated_at
        ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
        args: [id, p.srNo||null, p.loadType||null, p.country||null, p.projectName||null, p.priority||null, p.app||null, p.dashboard||null, p.status||null, p.date||null, p.startDate||null, p.endDate||null, p.manager||null, p.remark||null]
      });
      return res.status(201).json({ id });
    }
    if (req.method === 'PUT') {
      const id = Number(req.query.id || req.body.id);
      const p = req.body || {};
      await db.execute({
        sql: `update projects set sr_no=?, load_type=?, country=?, project_name=?, priority=?, app=?, dashboard=?, status=?, date=?, start_date=?, end_date=?, manager=?, remark=?, updated_at=datetime('now') where id=?`,
        args: [p.srNo||null, p.loadType||null, p.country||null, p.projectName||null, p.priority||null, p.app||null, p.dashboard||null, p.status||null, p.date||null, p.startDate||null, p.endDate||null, p.manager||null, p.remark||null, id]
      });
      return res.status(200).json({ ok: true });
    }
    if (req.method === 'DELETE') {
      const id = Number(req.query.id || req.body.id);
      await db.execute({ sql: `delete from projects where id=?`, args: [id] });
      return res.status(200).json({ ok: true });
    }
    res.setHeader('Allow', 'GET,POST,PUT,DELETE');
    return res.status(405).json({ error: 'Method Not Allowed' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}

