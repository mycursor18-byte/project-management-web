import { db, ensureSchema } from "./_db.js";

export default async function handler(req, res) {
  try {
    await ensureSchema();
    if (req.method === 'GET') {
      const rows = await db.execute(`select * from changes order by id desc`);
      return res.status(200).json(rows.rows);
    }
    if (req.method === 'POST') {
      const c = req.body || {};
      const id = Date.now();
      await db.execute({
        sql: `insert into changes (
          id, cm_number, company, category, project_name, description, requestor, request_date, change_item, priority, risk_level, process_status, implementation_status, begin_date, end_date, updated_at
        ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
        args: [id, c.cmNumber||null, c.company||null, c.category||null, c.projectName||null, c.description||null, c.requestor||null, c.requestDate||null, c.changeItem||null, c.priority||null, c.riskLevel||null, c.processStatus||null, c.implementationStatus||null, c.beginDate||null, c.endDate||null]
      });
      return res.status(201).json({ id });
    }
    if (req.method === 'PUT') {
      const id = Number(req.query.id || req.body.id);
      const c = req.body || {};
      await db.execute({
        sql: `update changes set cm_number=?, company=?, category=?, project_name=?, description=?, requestor=?, request_date=?, change_item=?, priority=?, risk_level=?, process_status=?, implementation_status=?, begin_date=?, end_date=?, updated_at=datetime('now') where id=?`,
        args: [c.cmNumber||null, c.company||null, c.category||null, c.projectName||null, c.description||null, c.requestor||null, c.requestDate||null, c.changeItem||null, c.priority||null, c.riskLevel||null, c.processStatus||null, c.implementationStatus||null, c.beginDate||null, c.endDate||null, id]
      });
      return res.status(200).json({ ok: true });
    }
    if (req.method === 'DELETE') {
      const id = Number(req.query.id || req.body.id);
      await db.execute({ sql: `delete from changes where id=?`, args: [id] });
      return res.status(200).json({ ok: true });
    }
    res.setHeader('Allow', 'GET,POST,PUT,DELETE');
    return res.status(405).json({ error: 'Method Not Allowed' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}

