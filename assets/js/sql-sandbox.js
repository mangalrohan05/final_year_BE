/* ==========================================================================
   IN-BROWSER RELATIONAL SQL ENGINE & PLAYGROUND (Zero Deps, Works Offline)
   Supports CTEs (WITH), Multi-JOIN / Self-JOIN / LEFT JOIN, Subqueries,
   GROUP BY + HAVING, Window Functions (ROW_NUMBER, RANK, DENSE_RANK,
   running SUM/AVG/COUNT OVER, LAG/LEAD), CASE WHEN, UNION, ORDER BY, LIMIT,
   plus INSERT / UPDATE / DELETE / CREATE TABLE & Instant Reset.
   ========================================================================== */
(function () {
  "use strict";

  function cloneSeedDb() {
    return {
      departments: {
        cols: ["dept_id", "dept_name", "location"],
        rows: [
          { dept_id: 10, dept_name: "Engineering", location: "Jaipur" },
          { dept_id: 20, dept_name: "Fund Accounting", location: "Jaipur" },
          { dept_id: 30, dept_name: "Risk & QA", location: "Mumbai" },
          { dept_id: 40, dept_name: "Treasury", location: "Delhi" }
        ]
      },
      employees: {
        cols: ["emp_id", "name", "dept_id", "manager_id", "role", "salary", "hire_date", "email"],
        rows: [
          { emp_id: 101, name: "Aarav Sharma", dept_id: 10, manager_id: null, role: "VP Engineering", salary: 140000, hire_date: "2021-02-10", email: "aarav@navportal.in" },
          { emp_id: 102, name: "Rohan Gupta", dept_id: 10, manager_id: 101, role: "Lead SDE", salary: 95000, hire_date: "2022-05-14", email: "rohan@navportal.in" },
          { emp_id: 103, name: "Priya Verma", dept_id: 10, manager_id: 102, role: "SDE-1", salary: 85000, hire_date: "2023-07-01", email: "priya@navportal.in" },
          { emp_id: 104, name: "Neha Jain", dept_id: 20, manager_id: 101, role: "Fund Controller", salary: 95000, hire_date: "2022-09-18", email: "neha@navportal.in" },
          { emp_id: 105, name: "Kabir Mehta", dept_id: 20, manager_id: 104, role: "Senior Analyst", salary: 85000, hire_date: "2023-03-22", email: "priya@navportal.in" },
          { emp_id: 106, name: "Simran Kaur", dept_id: 20, manager_id: 104, role: "Analyst", salary: 62000, hire_date: "2024-01-12", email: null },
          { emp_id: 107, name: "Dev Patel", dept_id: 30, manager_id: 101, role: "QA Lead", salary: 98000, hire_date: "2022-11-03", email: "dev@navportal.in" },
          { emp_id: 108, name: "Ananya Roy", dept_id: 30, manager_id: 107, role: "QA Engineer", salary: 105000, hire_date: "2024-06-20", email: "ananya@navportal.in" }
        ]
      },
      funds: {
        cols: ["fund_id", "fund_name", "category", "nav_price"],
        rows: [
          { fund_id: 1, fund_name: "Alpha Equity Growth", category: "Equity", nav_price: 142.50 },
          { fund_id: 2, fund_name: "Liquid Shield Debt", category: "Debt", nav_price: 28.40 },
          { fund_id: 3, fund_name: "Global Arbitrage Plus", category: "Hybrid", nav_price: 76.10 },
          { fund_id: 4, fund_name: "Dormant Legacy Trust", category: "Debt", nav_price: 10.00 }
        ]
      },
      transactions: {
        cols: ["tx_id", "fund_id", "investor_name", "tx_type", "amount", "tx_date"],
        rows: [
          { tx_id: 1001, fund_id: 1, investor_name: "Meera Shah", tx_type: "BUY", amount: 50000, tx_date: "2025-01-05" },
          { tx_id: 1002, fund_id: 1, investor_name: "Meera Shah", tx_type: "BUY", amount: 25000, tx_date: "2025-01-18" },
          { tx_id: 1003, fund_id: 2, investor_name: "Meera Shah", tx_type: "SELL", amount: -15000, tx_date: "2025-02-02" },
          { tx_id: 1004, fund_id: 1, investor_name: "Vikram Joshi", tx_type: "BUY", amount: 80000, tx_date: "2025-01-10" },
          { tx_id: 1005, fund_id: 3, investor_name: "Vikram Joshi", tx_type: "BUY", amount: 40000, tx_date: "2025-02-11" },
          { tx_id: 1006, fund_id: 3, investor_name: "Karan Singh", tx_type: "BUY", amount: 30000, tx_date: "2025-02-15" }
        ]
      }
    };
  }

  /* ---- Tokenizer ---- */
  function tokenize(sql) {
    var tokens = [];
    var i = 0;
    var n = sql.length;
    while (i < n) {
      var ch = sql[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === "-" && sql[i + 1] === "-") {
        while (i < n && sql[i] !== "\n") i++;
        continue;
      }
      if (ch === "/" && sql[i + 1] === "*") {
        i += 2;
        while (i < n && !(sql[i] === "*" && sql[i + 1] === "/")) i++;
        i += 2;
        continue;
      }
      if (ch === "'") {
        var str = "";
        i++;
        while (i < n) {
          if (sql[i] === "'" && sql[i + 1] === "'") { str += "'"; i += 2; }
          else if (sql[i] === "'") { i++; break; }
          else str += sql[i++];
        }
        tokens.push({ t: "str", v: str });
        continue;
      }
      if (ch === '"' || ch === "`") {
        var q = ch, id = "";
        i++;
        while (i < n && sql[i] !== q) id += sql[i++];
        if (i < n) i++;
        tokens.push({ t: "id", v: id });
        continue;
      }
      var two = sql.slice(i, i + 2);
      if (two === "<=" || two === ">=" || two === "<>" || two === "!=" || two === "||") {
        tokens.push({ t: "op", v: two });
        i += 2;
        continue;
      }
      if ("(),.;+-*/%<>=[]".indexOf(ch) !== -1) {
        tokens.push({ t: ch === "(" || ch === ")" || ch === "," || ch === ";" || ch === "." ? "p" : "op", v: ch });
        i++;
        continue;
      }
      if (/[0-9]/.test(ch)) {
        var num = "";
        while (i < n && /[0-9.]/.test(sql[i])) num += sql[i++];
        tokens.push({ t: "num", v: parseFloat(num) });
        continue;
      }
      if (/[A-Za-z_@$]/.test(ch)) {
        var w = "";
        while (i < n && /[A-Za-z0-9_@$]/.test(sql[i])) w += sql[i++];
        tokens.push({ t: "w", v: w, u: w.toUpperCase() });
        continue;
      }
      throw new Error("Unexpected character near: " + sql.slice(i, i + 12));
    }
    return tokens;
  }

  /* ---- Expression & Query Parser ---- */
  function isKw(tok, kw) { return tok && tok.t === "w" && tok.u === kw; }
  function isP(tok, v) { return tok && (tok.t === "p" || tok.t === "op") && tok.v === v; }

  function splitByTopComma(toks) {
    var parts = [], cur = [], depth = 0;
    for (var i = 0; i < toks.length; i++) {
      if (isP(toks[i], "(")) depth++;
      else if (isP(toks[i], ")")) depth--;
      if (depth === 0 && isP(toks[i], ",")) {
        parts.push(cur); cur = [];
      } else {
        cur.push(toks[i]);
      }
    }
    if (cur.length) parts.push(cur);
    return parts;
  }

  function splitTopLevelStatements(toks) {
    var stmts = [], cur = [], depth = 0;
    for (var i = 0; i < toks.length; i++) {
      if (isP(toks[i], "(")) depth++;
      else if (isP(toks[i], ")")) depth--;
      if (depth === 0 && isP(toks[i], ";")) {
        if (cur.length) stmts.push(cur);
        cur = [];
      } else cur.push(toks[i]);
    }
    if (cur.length) stmts.push(cur);
    return stmts;
  }

  function findMatchingParen(toks, openIdx) {
    var depth = 0;
    for (var i = openIdx; i < toks.length; i++) {
      if (isP(toks[i], "(")) depth++;
      else if (isP(toks[i], ")")) {
        depth--;
        if (depth === 0) return i;
      }
    }
    throw new Error("Unclosed parenthesis '('");
  }

  function parseExpression(toks) {
    var pos = 0;
    function peek() { return toks[pos]; }
    function next() { return toks[pos++]; }

    function parseOr() {
      var left = parseAnd();
      while (isKw(peek(), "OR")) { next(); left = { k: "or", l: left, r: parseAnd() }; }
      return left;
    }
    function parseAnd() {
      var left = parseNot();
      while (isKw(peek(), "AND")) { next(); left = { k: "and", l: left, r: parseNot() }; }
      return left;
    }
    function parseNot() {
      if (isKw(peek(), "NOT")) { next(); return { k: "not", e: parseNot() }; }
      return parseComp();
    }
    function parseComp() {
      if (isKw(peek(), "EXISTS") && isP(toks[pos + 1], "(")) {
        next();
        var end = findMatchingParen(toks, pos);
        var subToks = toks.slice(pos + 1, end);
        pos = end + 1;
        return { k: "exists", q: subToks };
      }
      var left = parseAdd();
      while (peek()) {
        var cur = peek();
        if (isKw(cur, "IS")) {
          next();
          var neg = false;
          if (isKw(peek(), "NOT")) { neg = true; next(); }
          if (!isKw(next(), "NULL")) throw new Error("Expected NULL after IS");
          left = { k: "isnull", e: left, neg: neg };
          continue;
        }
        var notPrefix = false;
        if (isKw(cur, "NOT") && (isKw(toks[pos + 1], "IN") || isKw(toks[pos + 1], "BETWEEN") || isKw(toks[pos + 1], "LIKE"))) {
          notPrefix = true; next(); cur = peek();
        }
        if (isKw(cur, "IN") && isP(toks[pos + 1], "(")) {
          next();
          var endIn = findMatchingParen(toks, pos);
          var inner = toks.slice(pos + 1, endIn);
          pos = endIn + 1;
          if (isKw(inner[0], "SELECT") || isKw(inner[0], "WITH")) {
            left = { k: "in_sub", e: left, q: inner, neg: notPrefix };
          } else {
            var items = splitByTopComma(inner).map(parseExpression);
            left = { k: "in_list", e: left, list: items, neg: notPrefix };
          }
          continue;
        }
        if (isKw(cur, "BETWEEN")) {
          next();
          var low = parseAdd();
          if (!isKw(next(), "AND")) throw new Error("Expected AND inside BETWEEN");
          var high = parseAdd();
          left = { k: "between", e: left, lo: low, hi: high, neg: notPrefix };
          continue;
        }
        if (isKw(cur, "LIKE")) {
          next();
          left = { k: "like", l: left, r: parseAdd(), neg: notPrefix };
          continue;
        }
        if (cur.t === "op" && ["=", "!=", "<>", "<", "<=", ">", ">="].indexOf(cur.v) !== -1) {
          next();
          left = { k: "cmp", op: cur.v, l: left, r: parseAdd() };
          continue;
        }
        break;
      }
      return left;
    }
    function parseAdd() {
      var left = parseMul();
      while (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "-" || peek().v === "||")) {
        var op = next().v;
        left = { k: "bin", op: op, l: left, r: parseMul() };
      }
      return left;
    }
    function parseMul() {
      var left = parseUnary();
      while (peek() && peek().t === "op" && (peek().v === "*" || peek().v === "/" || peek().v === "%")) {
        var op = next().v;
        left = { k: "bin", op: op, l: left, r: parseUnary() };
      }
      return left;
    }
    function parseUnary() {
      if (peek() && peek().t === "op" && peek().v === "-") { next(); return { k: "neg", e: parseUnary() }; }
      if (peek() && peek().t === "op" && peek().v === "+") { next(); return parseUnary(); }
      return parsePrimary();
    }
    function parsePrimary() {
      var cur = peek();
      if (!cur) throw new Error("Unexpected end of expression");
      if (cur.t === "num") { next(); return { k: "lit", v: cur.v }; }
      if (cur.t === "str") { next(); return { k: "lit", v: cur.v }; }
      if (isKw(cur, "NULL")) { next(); return { k: "lit", v: null }; }
      if (isKw(cur, "TRUE")) { next(); return { k: "lit", v: 1 }; }
      if (isKw(cur, "FALSE")) { next(); return { k: "lit", v: 0 }; }

      if (isKw(cur, "CASE")) {
        next();
        var base = null;
        if (!isKw(peek(), "WHEN")) base = parseOr();
        var branches = [], els = null;
        while (isKw(peek(), "WHEN")) {
          next();
          var cond = parseOr();
          if (!isKw(next(), "THEN")) throw new Error("Expected THEN in CASE");
          branches.push({ c: cond, v: parseOr() });
        }
        if (isKw(peek(), "ELSE")) { next(); els = parseOr(); }
        if (!isKw(next(), "END")) throw new Error("Expected END in CASE");
        return { k: "case", base: base, br: branches, els: els };
      }

      if (isP(cur, "(")) {
        var endP = findMatchingParen(toks, pos);
        var inside = toks.slice(pos + 1, endP);
        pos = endP + 1;
        if (isKw(inside[0], "SELECT") || isKw(inside[0], "WITH")) return { k: "sub", q: inside };
        return parseExpression(inside);
      }

      if (cur.t === "op" && cur.v === "*") { next(); return { k: "star", tbl: null }; }

      if (cur.t === "w" || cur.t === "id") {
        next();
        if (isP(peek(), "(")) {
          var fnName = (cur.u || cur.v.toUpperCase());
          var endFn = findMatchingParen(toks, pos);
          var argToks = toks.slice(pos + 1, endFn);
          pos = endFn + 1;
          var distinct = false;
          if (isKw(argToks[0], "DISTINCT")) { distinct = true; argToks = argToks.slice(1); }
          var args = argToks.length ? splitByTopComma(argToks).map(parseExpression) : [];

          var overSpec = null;
          if (isKw(peek(), "OVER") && isP(toks[pos + 1], "(")) {
            next();
            var endOv = findMatchingParen(toks, pos);
            overSpec = parseWindowOver(toks.slice(pos + 1, endOv));
            pos = endOv + 1;
          }
          if (overSpec) return { k: "win", fn: fnName, args: args, distinct: distinct, over: overSpec };
          return { k: "fn", fn: fnName, args: args, distinct: distinct };
        }
        if (isP(peek(), ".")) {
          next();
          var col = next();
          if (!col) throw new Error("Expected column after '.'");
          if (col.t === "op" && col.v === "*") return { k: "star", tbl: cur.v };
          return { k: "col", tbl: cur.v, col: col.v };
        }
        return { k: "col", tbl: null, col: cur.v };
      }
      throw new Error("Unexpected token in expression: " + cur.v);
    }

    return parseOr();
  }

  function parseWindowOver(toks) {
    var spec = { partitionBy: [], orderBy: [] };
    var i = 0;
    if (isKw(toks[i], "PARTITION") && isKw(toks[i + 1], "BY")) {
      i += 2;
      var pStart = i, depth = 0;
      while (i < toks.length) {
        if (isP(toks[i], "(")) depth++;
        else if (isP(toks[i], ")")) depth--;
        if (depth === 0 && isKw(toks[i], "ORDER")) break;
        i++;
      }
      spec.partitionBy = splitByTopComma(toks.slice(pStart, i)).map(parseExpression);
    }
    if (isKw(toks[i], "ORDER") && isKw(toks[i + 1], "BY")) {
      i += 2;
      var parts = splitByTopComma(toks.slice(i));
      spec.orderBy = parts.map(function (p) {
        var dir = "ASC";
        if (isKw(p[p.length - 1], "DESC")) { dir = "DESC"; p = p.slice(0, -1); }
        else if (isKw(p[p.length - 1], "ASC")) { p = p.slice(0, -1); }
        return { expr: parseExpression(p), dir: dir };
      });
    }
    return spec;
  }

  function makeRowScope(aliasMap, flatObj, parentScope) {
    return { aliases: aliasMap || {}, flat: flatObj || {}, parent: parentScope || null };
  }

  function lookupCol(scope, tbl, col) {
    var colLow = col.toLowerCase();
    var cur = scope;
    while (cur) {
      if (tbl) {
        var tLow = tbl.toLowerCase();
        var rec = cur.aliases[tLow];
        if (rec) {
          for (var k in rec) {
            if (Object.prototype.hasOwnProperty.call(rec, k) && k.toLowerCase() === colLow) return rec[k];
          }
          return null;
        }
      } else {
        for (var fk in cur.flat) {
          if (Object.prototype.hasOwnProperty.call(cur.flat, fk) && fk.toLowerCase() === colLow) return cur.flat[fk];
        }
        var found = false, val = null;
        for (var ak in cur.aliases) {
          var ar = cur.aliases[ak];
          if (!ar) continue;
          for (var ck in ar) {
            if (Object.prototype.hasOwnProperty.call(ar, ck) && ck.toLowerCase() === colLow) {
              if (!found) { found = true; val = ar[ck]; }
            }
          }
        }
        if (found) return val;
      }
      cur = cur.parent;
    }
    return null;
  }

  function sqlCmp(a, b) {
    if (a === null || a === undefined || b === null || b === undefined) return null;
    if (typeof a === "number" && typeof b === "number") return a < b ? -1 : a > b ? 1 : 0;
    if (!isNaN(Number(a)) && !isNaN(Number(b)) && a !== "" && b !== "" && typeof a !== "boolean" && typeof b !== "boolean") {
      var na = Number(a), nb = Number(b);
      if (na < nb) return -1;
      if (na > nb) return 1;
      return 0;
    }
    var sa = String(a), sb = String(b);
    return sa < sb ? -1 : sa > sb ? 1 : 0;
  }

  function isTruthy(v) { return Boolean(v) && v !== 0; }

  function evalAggregate(node, groupRows, db, env, parentScope) {
    var fn = node.fn;
    var vals = [];
    if (fn === "COUNT" && node.args.length === 1 && node.args[0].k === "star") {
      return groupRows.length;
    }
    for (var i = 0; i < groupRows.length; i++) {
      var v = node.args.length ? evalExpr(node.args[0], groupRows[i], db, env, parentScope) : null;
      if (v !== null && v !== undefined) vals.push(v);
    }
    if (node.distinct) {
      var seen = {}, uniq = [];
      vals.forEach(function (x) { var k = typeof x + ":" + String(x); if (!seen[k]) { seen[k] = 1; uniq.push(x); } });
      vals = uniq;
    }
    if (fn === "COUNT") return vals.length;
    if (vals.length === 0) return null;
    if (fn === "SUM") return vals.reduce(function (a, b) { return Number(a) + Number(b); }, 0);
    if (fn === "AVG") return vals.reduce(function (a, b) { return Number(a) + Number(b); }, 0) / vals.length;
    if (fn === "MIN") return vals.reduce(function (a, b) { return sqlCmp(a, b) <= 0 ? a : b; });
    if (fn === "MAX") return vals.reduce(function (a, b) { return sqlCmp(a, b) >= 0 ? a : b; });
    if (fn === "GROUP_CONCAT") return vals.join(", ");
    return null;
  }

  function containsAgg(node) {
    if (!node || typeof node !== "object") return false;
    if (node.k === "fn" && ["COUNT", "SUM", "AVG", "MIN", "MAX", "GROUP_CONCAT"].indexOf(node.fn) !== -1) return true;
    if (node.k === "win") return false;
    for (var key in node) {
      if (key === "q") continue;
      var v = node[key];
      if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) if (containsAgg(v[i])) return true; }
      else if (v && typeof v === "object" && containsAgg(v)) return true;
    }
    return false;
  }

  function evalExpr(node, scope, db, env, winLookup) {
    if (!node) return null;
    if (winLookup && node._winKey && Object.prototype.hasOwnProperty.call(winLookup, node._winKey)) {
      return winLookup[node._winKey];
    }
    if (scope && scope._groupRows && node.k === "fn" && ["COUNT", "SUM", "AVG", "MIN", "MAX", "GROUP_CONCAT"].indexOf(node.fn) !== -1) {
      return evalAggregate(node, scope._groupRows, db, env, scope);
    }

    switch (node.k) {
      case "lit": return node.v;
      case "col": return lookupCol(scope, node.tbl, node.col);
      case "neg": {
        var nv = evalExpr(node.e, scope, db, env, winLookup);
        return nv === null ? null : -Number(nv);
      }
      case "not": {
        var b = evalExpr(node.e, scope, db, env, winLookup);
        return b === null ? null : (isTruthy(b) ? 0 : 1);
      }
      case "and": {
        var l = evalExpr(node.l, scope, db, env, winLookup);
        var r = evalExpr(node.r, scope, db, env, winLookup);
        if (l === 0 || l === false || r === 0 || r === false) return 0;
        if (l === null || r === null) return null;
        return 1;
      }
      case "or": {
        var lo = evalExpr(node.l, scope, db, env, winLookup);
        var ro = evalExpr(node.r, scope, db, env, winLookup);
        if (isTruthy(lo) || isTruthy(ro)) return 1;
        if (lo === null || ro === null) return null;
        return 0;
      }
      case "isnull": {
        var v = evalExpr(node.e, scope, db, env, winLookup);
        var isNull = v === null || v === undefined;
        return (node.neg ? !isNull : isNull) ? 1 : 0;
      }
      case "cmp": {
        var lv = evalExpr(node.l, scope, db, env, winLookup);
        var rv = evalExpr(node.r, scope, db, env, winLookup);
        var c = sqlCmp(lv, rv);
        if (c === null) return null;
        if (node.op === "=") return c === 0 ? 1 : 0;
        if (node.op === "!=" || node.op === "<>") return c !== 0 ? 1 : 0;
        if (node.op === "<") return c < 0 ? 1 : 0;
        if (node.op === "<=") return c <= 0 ? 1 : 0;
        if (node.op === ">") return c > 0 ? 1 : 0;
        if (node.op === ">=") return c >= 0 ? 1 : 0;
        return 0;
      }
      case "bin": {
        var bl = evalExpr(node.l, scope, db, env, winLookup);
        var br = evalExpr(node.r, scope, db, env, winLookup);
        if (node.op === "||") return (bl === null || br === null) ? null : String(bl) + String(br);
        if (bl === null || br === null) return null;
        if (node.op === "+") return Number(bl) + Number(br);
        if (node.op === "-") return Number(bl) - Number(br);
        if (node.op === "*") return Number(bl) * Number(br);
        if (node.op === "/") return Number(br) === 0 ? null : Number(bl) / Number(br);
        if (node.op === "%") return Number(br) === 0 ? null : Number(bl) % Number(br);
        return null;
      }
      case "between": {
        var bv = evalExpr(node.e, scope, db, env, winLookup);
        var blo = evalExpr(node.lo, scope, db, env, winLookup);
        var bhi = evalExpr(node.hi, scope, db, env, winLookup);
        var c1 = sqlCmp(bv, blo), c2 = sqlCmp(bv, bhi);
        if (c1 === null || c2 === null) return null;
        var inside = c1 >= 0 && c2 <= 0;
        return (node.neg ? !inside : inside) ? 1 : 0;
      }
      case "like": {
        var sl = evalExpr(node.l, scope, db, env, winLookup);
        var sr = evalExpr(node.r, scope, db, env, winLookup);
        if (sl === null || sr === null) return null;
        var pat = String(sr).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".");
        var ok = new RegExp("^" + pat + "$", "i").test(String(sl));
        return (node.neg ? !ok : ok) ? 1 : 0;
      }
      case "in_list": {
        var iv = evalExpr(node.e, scope, db, env, winLookup);
        if (iv === null) return null;
        var hasNull = false;
        for (var ii = 0; ii < node.list.length; ii++) {
          var cand = evalExpr(node.list[ii], scope, db, env, winLookup);
          if (cand === null) hasNull = true;
          else if (sqlCmp(iv, cand) === 0) return node.neg ? 0 : 1;
        }
        if (hasNull) return null;
        return node.neg ? 1 : 0;
      }
      case "in_sub": {
        var isv = evalExpr(node.e, scope, db, env, winLookup);
        if (isv === null) return null;
        var subRes = runSelectQuery(node.q, db, env, scope);
        var subHasNull = false;
        var firstCol = subRes.cols[0];
        for (var si = 0; si < subRes.rows.length; si++) {
          var sv = subRes.rows[si][firstCol];
          if (sv === null) subHasNull = true;
          else if (sqlCmp(isv, sv) === 0) return node.neg ? 0 : 1;
        }
        if (subHasNull) return null;
        return node.neg ? 1 : 0;
      }
      case "exists": {
        var exRes = runSelectQuery(node.q, db, env, scope);
        return exRes.rows.length > 0 ? 1 : 0;
      }
      case "sub": {
        var res = runSelectQuery(node.q, db, env, scope);
        if (res.rows.length === 0) return null;
        return res.rows[0][res.cols[0]];
      }
      case "case": {
        var bVal = node.base ? evalExpr(node.base, scope, db, env, winLookup) : null;
        for (var ci = 0; ci < node.br.length; ci++) {
          var br = node.br[ci];
          var hit = node.base
            ? sqlCmp(bVal, evalExpr(br.c, scope, db, env, winLookup)) === 0
            : isTruthy(evalExpr(br.c, scope, db, env, winLookup));
          if (hit) return evalExpr(br.v, scope, db, env, winLookup);
        }
        return node.els ? evalExpr(node.els, scope, db, env, winLookup) : null;
      }
      case "fn": {
        var args = node.args.map(function (a) { return evalExpr(a, scope, db, env, winLookup); });
        switch (node.fn) {
          case "COALESCE":
          case "IFNULL":
            for (var fi = 0; fi < args.length; fi++) if (args[fi] !== null && args[fi] !== undefined) return args[fi];
            return null;
          case "NULLIF": return sqlCmp(args[0], args[1]) === 0 ? null : args[0];
          case "UPPER": return args[0] === null ? null : String(args[0]).toUpperCase();
          case "LOWER": return args[0] === null ? null : String(args[0]).toLowerCase();
          case "LENGTH": return args[0] === null ? null : String(args[0]).length;
          case "ABS": return args[0] === null ? null : Math.abs(Number(args[0]));
          case "ROUND": {
            if (args[0] === null) return null;
            var d = args[1] !== undefined ? Number(args[1]) : 0;
            var f = Math.pow(10, d);
            return Math.round(Number(args[0]) * f) / f;
          }
          case "CONCAT": return args.map(function (x) { return x === null ? "" : String(x); }).join("");
          case "IIF": return isTruthy(args[0]) ? args[1] : args[2];
          case "YEAR": return args[0] ? parseInt(String(args[0]).slice(0, 4), 10) : null;
          default: throw new Error("Unsupported SQL function: " + node.fn);
        }
      }
      default: return null;
    }
  }

  function findClauses(toks) {
    var depth = 0, out = [];
    var stops = {
      FROM: 1, WHERE: 1, GROUP: 1, HAVING: 1, ORDER: 1, LIMIT: 1,
      UNION: 1, INTERSECT: 1, EXCEPT: 1, JOIN: 1, INNER: 1, LEFT: 1, RIGHT: 1, FULL: 1, CROSS: 1, ON: 1
    };
    for (var i = 0; i < toks.length; i++) {
      if (isP(toks[i], "(")) depth++;
      else if (isP(toks[i], ")")) depth--;
      else if (depth === 0 && toks[i].t === "w" && stops[toks[i].u]) {
        out.push({ kw: toks[i].u, i: i });
      }
    }
    return out;
  }

  function runSelectQuery(toks, db, env, outerScope) {
    var localEnv = { ctes: Object.assign({}, (env && env.ctes) || {}) };
    var pos = 0;

    if (isKw(toks[pos], "WITH")) {
      pos++;
      if (isKw(toks[pos], "RECURSIVE")) pos++;
      while (pos < toks.length) {
        var cteName = toks[pos++].v.toLowerCase();
        if (isP(toks[pos], "(")) pos = findMatchingParen(toks, pos) + 1;
        if (!isKw(toks[pos++], "AS")) throw new Error("Expected AS in WITH CTE");
        if (!isP(toks[pos], "(")) throw new Error("Expected '(' after CTE AS");
        var endCte = findMatchingParen(toks, pos);
        var cteBody = toks.slice(pos + 1, endCte);
        pos = endCte + 1;
        localEnv.ctes[cteName] = runSelectQuery(cteBody, db, localEnv, outerScope);
        if (isP(toks[pos], ",")) pos++;
        else break;
      }
    }

    var rest = toks.slice(pos);
    // Split top-level set operators (UNION, UNION ALL, INTERSECT, EXCEPT) cleanly
    var depth = 0, setSplit = -1, setOp = null, setAll = false;
    for (var si = 0; si < rest.length; si++) {
      if (isP(rest[si], "(")) depth++;
      else if (isP(rest[si], ")")) depth--;
      else if (depth === 0 && (isKw(rest[si], "UNION") || isKw(rest[si], "INTERSECT") || isKw(rest[si], "EXCEPT"))) {
        setSplit = si;
        setOp = rest[si].u;
        setAll = isKw(rest[si + 1], "ALL");
        break;
      }
    }
    if (setSplit !== -1) {
      var leftRes = runSelectCore(rest.slice(0, setSplit), db, localEnv, outerScope);
      var rightStart = setSplit + (setAll ? 2 : 1);
      var rightRes = runSelectQuery(rest.slice(rightStart), db, localEnv, outerScope);
      return applySetOp(setOp, setAll, leftRes, rightRes);
    }
    return runSelectCore(rest, db, localEnv, outerScope);
  }

  function applySetOp(op, isAll, lRes, rRes) {
    var cols = lRes.cols.slice();
    var mapRow = function (r, srcCols) {
      var obj = {};
      cols.forEach(function (c, i) { obj[c] = r[srcCols[i]]; });
      return obj;
    };
    var rowKey = function (r) { return JSON.stringify(cols.map(function (c) { return r[c]; })); };
    var leftRows = lRes.rows;
    var rightRows = rRes.rows.map(function (r) { return mapRow(r, rRes.cols); });

    if (op === "UNION" && isAll) return { cols: cols, rows: leftRows.concat(rightRows) };
    var out = [], seen = {};
    if (op === "UNION") {
      leftRows.concat(rightRows).forEach(function (r) {
        var k = rowKey(r); if (!seen[k]) { seen[k] = 1; out.push(r); }
      });
      return { cols: cols, rows: out };
    }
    var rightSet = {};
    rightRows.forEach(function (r) { rightSet[rowKey(r)] = 1; });
    leftRows.forEach(function (r) {
      var k = rowKey(r);
      if (seen[k]) return;
      if ((op === "INTERSECT" && rightSet[k]) || (op === "EXCEPT" && !rightSet[k])) {
        seen[k] = 1; out.push(r);
      }
    });
    return { cols: cols, rows: out };
  }

  function runSelectCore(toks, db, env, outerScope) {
    if (!isKw(toks[0], "SELECT")) throw new Error("Expected SELECT");
    var i = 1;
    var isDistinct = false;
    if (isKw(toks[i], "DISTINCT")) { isDistinct = true; i++; }

    var clauses = findClauses(toks);
    var endSel = toks.length;
    for (var ci = 0; ci < clauses.length; ci++) {
      if (["FROM", "WHERE", "GROUP", "HAVING", "ORDER", "LIMIT"].indexOf(clauses[ci].kw) !== -1) {
        endSel = clauses[ci].i; break;
      }
    }
    var selParts = splitByTopComma(toks.slice(i, endSel));
    var selectItems = selParts.map(function (p) {
      var alias = null;
      var exprToks = p;
      var asIdx = -1, depth = 0;
      for (var k = 0; k < p.length; k++) {
        if (isP(p[k], "(")) depth++;
        else if (isP(p[k], ")")) depth--;
        else if (depth === 0 && isKw(p[k], "AS") && k === p.length - 2) { asIdx = k; break; }
      }
      if (asIdx !== -1) {
        alias = p[p.length - 1].v;
        exprToks = p.slice(0, asIdx);
      } else if (p.length >= 2 && (p[p.length - 1].t === "w" || p[p.length - 1].t === "id")) {
        var prev = p[p.length - 2];
        var kw = p[p.length - 1].u;
        if (prev && !isKw(prev, "CASE") && kw !== "END" && kw !== "NULL" && (isP(prev, ")") || prev.t === "w" || prev.t === "id" || prev.t === "num" || prev.t === "str")) {
          if (p.length === 2 || !isP(p[p.length - 2], ".")) {
            alias = p[p.length - 1].v;
            exprToks = p.slice(0, -1);
          }
        }
      }
      var expr = parseExpression(exprToks);
      if (!alias) {
        if (expr.k === "col") alias = expr.col;
        else if (expr.k === "fn" || expr.k === "win") alias = expr.fn.toLowerCase();
        else alias = "expr";
      }
      return { expr: expr, alias: alias };
    });

    function getSlice(startKw, stopKws) {
      var sIdx = -1;
      for (var m = 0; m < clauses.length; m++) {
        if (clauses[m].kw === startKw) { sIdx = clauses[m].i; break; }
      }
      if (sIdx === -1) return null;
      var eIdx = toks.length;
      for (var n = 0; n < clauses.length; n++) {
        if (clauses[n].i > sIdx && stopKws.indexOf(clauses[n].kw) !== -1) { eIdx = clauses[n].i; break; }
      }
      return toks.slice(sIdx + 1, eIdx);
    }

    var fromToks = getSlice("FROM", ["WHERE", "GROUP", "HAVING", "ORDER", "LIMIT"]);
    var whereToks = getSlice("WHERE", ["GROUP", "HAVING", "ORDER", "LIMIT"]);
    var groupToks = getSlice("GROUP", ["HAVING", "ORDER", "LIMIT"]);
    var havingToks = getSlice("HAVING", ["ORDER", "LIMIT"]);
    var orderToks = getSlice("ORDER", ["LIMIT"]);
    var limitToks = getSlice("LIMIT", []);

    /* Step 1: FROM & JOINs */
    var scopes = [];
    if (!fromToks || fromToks.length === 0) {
      scopes = [makeRowScope({}, {}, outerScope)];
    } else {
      scopes = evalFromClause(fromToks, db, env, outerScope);
    }

    /* Step 2: WHERE */
    if (whereToks) {
      var whereAst = parseExpression(whereToks);
      scopes = scopes.filter(function (sc) { return isTruthy(evalExpr(whereAst, sc, db, env, null)); });
    }

    /* Step 3: GROUP BY & Aggregates */
    var hasGroupBy = Boolean(groupToks);
    if (hasGroupBy && isKw(groupToks[0], "BY")) groupToks = groupToks.slice(1);
    var hasAggInSelOrHaving = selectItems.some(function (it) { return containsAgg(it.expr); }) || (havingToks && containsAgg(parseExpression(havingToks)));

    if (hasGroupBy || hasAggInSelOrHaving) {
      var groupExprs = hasGroupBy ? splitByTopComma(groupToks).map(parseExpression) : [];
      var buckets = [], bucketMap = {};
      if (scopes.length === 0 && !hasGroupBy) {
        buckets.push({ rep: makeRowScope({}, {}, outerScope), rows: [] });
      } else {
        for (var r = 0; r < scopes.length; r++) {
          var sc = scopes[r];
          var gVals = groupExprs.map(function (ge) { return evalExpr(ge, sc, db, env, null); });
          var gk = JSON.stringify(gVals);
          if (!bucketMap[gk]) {
            bucketMap[gk] = { rep: makeRowScope(sc.aliases, sc.flat, outerScope), rows: [] };
            buckets.push(bucketMap[gk]);
          }
          bucketMap[gk].rows.push(sc);
        }
      }
      scopes = buckets.map(function (bk) {
        bk.rep._groupRows = bk.rows;
        return bk.rep;
      });
      if (havingToks) {
        var havAst = parseExpression(havingToks);
        scopes = scopes.filter(function (sc) { return isTruthy(evalExpr(havAst, sc, db, env, null)); });
      }
    }

    /* Step 4: Window Functions */
    var winNodes = [];
    function collectWins(node) {
      if (!node || typeof node !== "object") return;
      if (node.k === "win") {
        node._winKey = "__win_" + winNodes.length;
        winNodes.push(node);
        return;
      }
      for (var k in node) {
        if (k === "q") continue;
        var v = node[k];
        if (Array.isArray(v)) v.forEach(collectWins);
        else if (v && typeof v === "object") collectWins(v);
      }
    }
    selectItems.forEach(function (it) { collectWins(it.expr); });
    var parsedOrder = null;
    if (orderToks) {
      var ot = isKw(orderToks[0], "BY") ? orderToks.slice(1) : orderToks;
      parsedOrder = splitByTopComma(ot).map(function (p) {
        var dir = "ASC";
        if (isKw(p[p.length - 1], "DESC")) { dir = "DESC"; p = p.slice(0, -1); }
        else if (isKw(p[p.length - 1], "ASC")) { p = p.slice(0, -1); }
        return { expr: parseExpression(p), dir: dir };
      });
      parsedOrder.forEach(function (o) { collectWins(o.expr); });
    }

    var rowWinMaps = scopes.map(function () { return {}; });
    winNodes.forEach(function (wNode) {
      computeWindowForRows(wNode, scopes, rowWinMaps, db, env);
    });

    /* Step 5: Evaluate ORDER BY BEFORE dropping unprojected columns if needed */
    var projected = scopes.map(function (sc, rIdx) {
      var rowObj = {}, cols = [];
      var wm = rowWinMaps[rIdx];
      selectItems.forEach(function (it) {
        if (it.expr.k === "star") {
          var src = it.expr.tbl ? (sc.aliases[it.expr.tbl.toLowerCase()] || {}) : sc.flat;
          for (var ck in src) {
            if (Object.prototype.hasOwnProperty.call(src, ck)) {
              var outC = uniqueColName(cols, ck);
              cols.push(outC);
              rowObj[outC] = src[ck];
            }
          }
        } else {
          var cname = uniqueColName(cols, it.alias);
          cols.push(cname);
          rowObj[cname] = evalExpr(it.expr, sc, db, env, wm);
        }
      });
      return { row: rowObj, cols: cols, scope: sc, winMap: wm };
    });

    var outCols = projected.length ? projected[0].cols : deriveZeroRowCols(selectItems, scopes, db, env);

    if (isDistinct) {
      var dSeen = {}, dFiltered = [];
      projected.forEach(function (pr) {
        var dk = JSON.stringify(outCols.map(function (c) { return pr.row[c]; }));
        if (!dSeen[dk]) { dSeen[dk] = 1; dFiltered.push(pr); }
      });
      projected = dFiltered;
    }

    if (parsedOrder && projected.length) {
      projected.sort(function (a, b) {
        for (var oi = 0; oi < parsedOrder.length; oi++) {
          var ord = parsedOrder[oi];
          var av = evalOrderVal(ord.expr, a, db, env);
          var bv = evalOrderVal(ord.expr, b, db, env);
          var c = compareWithNulls(av, bv);
          if (c !== 0) return ord.dir === "DESC" ? -c : c;
        }
        return 0;
      });
    }

    var outRows = projected.map(function (p) { return p.row; });

    if (limitToks && limitToks.length) {
      var lim = parseInt(limitToks[0].v, 10);
      var off = 0;
      if (isKw(limitToks[1], "OFFSET") && limitToks[2]) off = parseInt(limitToks[2].v, 10) || 0;
      else if (isP(limitToks[1], ",") && limitToks[2]) { off = lim; lim = parseInt(limitToks[2].v, 10) || 0; }
      outRows = outRows.slice(off, off + lim);
    }

    return { cols: outCols, rows: outRows };
  }

  function uniqueColName(cols, name) {
    if (cols.indexOf(name) === -1) return name;
    var n = 2;
    while (cols.indexOf(name + "_" + n) !== -1) n++;
    return name + "_" + n;
  }

  function deriveZeroRowCols(items) {
    var out = [];
    items.forEach(function (it) {
      out.push(uniqueColName(out, it.expr.k === "star" ? "result" : it.alias));
    });
    return out;
  }

  function evalOrderVal(expr, projItem, db, env) {
    if (expr.k === "col" && !expr.tbl) {
      for (var k in projItem.row) {
        if (k.toLowerCase() === expr.col.toLowerCase()) return projItem.row[k];
      }
    }
    return evalExpr(expr, projItem.scope, db, env, projItem.winMap);
  }

  function compareWithNulls(a, b) {
    var an = a === null || a === undefined;
    var bn = b === null || b === undefined;
    if (an && bn) return 0;
    if (an) return 1;
    if (bn) return -1;
    return sqlCmp(a, b);
  }

  function computeWindowForRows(wNode, scopes, rowWinMaps, db, env) {
    if (scopes.length === 0) return;
    var groups = {}, groupOrder = [];
    scopes.forEach(function (sc, idx) {
      var pKey = JSON.stringify((wNode.over.partitionBy || []).map(function (pe) { return evalExpr(pe, sc, db, env, null); }));
      if (!groups[pKey]) { groups[pKey] = []; groupOrder.push(pKey); }
      groups[pKey].push(idx);
    });

    var hasOrd = wNode.over.orderBy && wNode.over.orderBy.length > 0;
    groupOrder.forEach(function (pk) {
      var idxs = groups[pk];
      if (hasOrd) {
        idxs.sort(function (ia, ib) {
          for (var oi = 0; oi < wNode.over.orderBy.length; oi++) {
            var ob = wNode.over.orderBy[oi];
            var av = evalExpr(ob.expr, scopes[ia], db, env, null);
            var bv = evalExpr(ob.expr, scopes[ib], db, env, null);
            var c = compareWithNulls(av, bv);
            if (c !== 0) return ob.dir === "DESC" ? -c : c;
          }
          return ia - ib;
        });
      }

      var ordKey = function (rowIdx) {
        return JSON.stringify(wNode.over.orderBy.map(function (ob) { return evalExpr(ob.expr, scopes[rowIdx], db, env, null); }));
      };

      var curRank = 1, curDense = 0, prevKey = null;
      var runningSum = 0, runningCount = 0;
      var totalVals = idxs.map(function (rIdx) {
        if (wNode.args.length && wNode.args[0].k !== "star") return evalExpr(wNode.args[0], scopes[rIdx], db, env, null);
        return 1;
      });
      var fullSum = totalVals.reduce(function (a, b) { return b === null ? a : a + Number(b); }, 0);
      var fullCount = totalVals.filter(function (v) { return v !== null && v !== undefined; }).length;
      var numericNonNull = totalVals.filter(function (v) { return v !== null && v !== undefined; });
      var fullMin = numericNonNull.length ? numericNonNull.reduce(function (a, b) { return sqlCmp(a, b) <= 0 ? a : b; }) : null;
      var fullMax = numericNonNull.length ? numericNonNull.reduce(function (a, b) { return sqlCmp(a, b) >= 0 ? a : b; }) : null;

      idxs.forEach(function (rIdx, posInPart) {
        var key = hasOrd ? ordKey(rIdx) : "";
        if (posInPart === 0 || key !== prevKey) {
          curRank = posInPart + 1;
          curDense++;
          prevKey = key;
        }
        var rawArg = totalVals[posInPart];
        if (rawArg !== null && rawArg !== undefined) {
          runningSum += Number(rawArg);
          runningCount++;
        }

        var val = null;
        if (wNode.fn === "ROW_NUMBER") val = posInPart + 1;
        else if (wNode.fn === "RANK") val = curRank;
        else if (wNode.fn === "DENSE_RANK") val = curDense;
        else if (wNode.fn === "SUM") val = hasOrd ? runningSum : fullSum;
        else if (wNode.fn === "COUNT") val = hasOrd ? runningCount : fullCount;
        else if (wNode.fn === "AVG") val = hasOrd ? (runningCount ? runningSum / runningCount : null) : (fullCount ? fullSum / fullCount : null);
        else if (wNode.fn === "MIN") val = fullMin;
        else if (wNode.fn === "MAX") val = fullMax;
        else if (wNode.fn === "LAG") {
          var lOff = wNode.args[1] ? Number(evalExpr(wNode.args[1], scopes[rIdx], db, env, null)) : 1;
          var lDef = wNode.args[2] ? evalExpr(wNode.args[2], scopes[rIdx], db, env, null) : null;
          val = (posInPart - lOff >= 0) ? totalVals[posInPart - lOff] : lDef;
        } else if (wNode.fn === "LEAD") {
          var nOff = wNode.args[1] ? Number(evalExpr(wNode.args[1], scopes[rIdx], db, env, null)) : 1;
          var nDef = wNode.args[2] ? evalExpr(wNode.args[2], scopes[rIdx], db, env, null) : null;
          val = (posInPart + nOff < idxs.length) ? totalVals[posInPart + nOff] : nDef;
        }
        rowWinMaps[rIdx][wNode._winKey] = val;
      });
    });
  }

  function evalFromClause(fromToks, db, env, outerScope) {
    var pos = 0;
    function readTableItem() {
      var tblCols = [], tblRows = [], defAlias = "t";
      if (isP(fromToks[pos], "(")) {
        var end = findMatchingParen(fromToks, pos);
        var subRes = runSelectQuery(fromToks.slice(pos + 1, end), db, env, outerScope);
        pos = end + 1;
        tblCols = subRes.cols;
        tblRows = subRes.rows;
        defAlias = "_sub";
      } else {
        var tName = fromToks[pos++].v;
        var low = tName.toLowerCase();
        var src = env.ctes[low] || db[low];
        if (!src) throw new Error("Unknown table or CTE: " + tName);
        tblCols = src.cols;
        tblRows = src.rows;
        defAlias = low;
      }
      var alias = defAlias;
      if (isKw(fromToks[pos], "AS")) { pos++; alias = fromToks[pos++].v.toLowerCase(); }
      else if (fromToks[pos] && (fromToks[pos].t === "w" || fromToks[pos].t === "id") && !["INNER", "LEFT", "RIGHT", "FULL", "CROSS", "JOIN", "ON"].includes(fromToks[pos].u)) {
        alias = fromToks[pos++].v.toLowerCase();
      }
      return { alias: alias, cols: tblCols, rows: tblRows };
    }

    var base = readTableItem();
    var scopes = base.rows.map(function (r) {
      var aliases = {};
      aliases[base.alias] = Object.assign({}, r);
      return makeRowScope(aliases, Object.assign({}, r), outerScope);
    });

    while (pos < fromToks.length) {
      var jType = "INNER";
      if (isKw(fromToks[pos], "INNER")) { jType = "INNER"; pos++; }
      else if (isKw(fromToks[pos], "LEFT")) { jType = "LEFT"; pos++; if (isKw(fromToks[pos], "OUTER")) pos++; }
      else if (isKw(fromToks[pos], "RIGHT")) { jType = "RIGHT"; pos++; if (isKw(fromToks[pos], "OUTER")) pos++; }
      else if (isKw(fromToks[pos], "FULL")) { jType = "FULL"; pos++; if (isKw(fromToks[pos], "OUTER")) pos++; }
      else if (isKw(fromToks[pos], "CROSS")) { jType = "CROSS"; pos++; }
      else if (isP(fromToks[pos], ",")) { jType = "CROSS"; pos++; }

      if (jType !== "CROSS" || isKw(fromToks[pos], "JOIN")) {
        if (!isKw(fromToks[pos++], "JOIN")) throw new Error("Expected JOIN keyword");
      }

      var right = readTableItem();
      var onAst = null;
      if (isKw(fromToks[pos], "ON")) {
        pos++;
        var onStart = pos, depth = 0;
        while (pos < fromToks.length) {
          if (isP(fromToks[pos], "(")) depth++;
          else if (isP(fromToks[pos], ")")) depth--;
          if (depth === 0 && (isKw(fromToks[pos], "INNER") || isKw(fromToks[pos], "LEFT") || isKw(fromToks[pos], "RIGHT") || isKw(fromToks[pos], "FULL") || isKw(fromToks[pos], "CROSS") || isKw(fromToks[pos], "JOIN") || isP(fromToks[pos], ","))) {
            break;
          }
          pos++;
        }
        onAst = parseExpression(fromToks.slice(onStart, pos));
      }

      var nullRight = {}; right.cols.forEach(function (c) { nullRight[c] = null; });
      var rightMatched = right.rows.map(function () { return false; });
      var nextScopes = [];

      for (var li = 0; li < scopes.length; li++) {
        var ls = scopes[li];
        var matchedAny = false;
        for (var ri = 0; ri < right.rows.length; ri++) {
          var rr = right.rows[ri];
          var candAliases = Object.assign({}, ls.aliases);
          candAliases[right.alias] = Object.assign({}, rr);
          var candFlat = Object.assign({}, ls.flat, rr);
          var candScope = makeRowScope(candAliases, candFlat, outerScope);
          if (!onAst || isTruthy(evalExpr(onAst, candScope, db, env, null))) {
            matchedAny = true;
            rightMatched[ri] = true;
            nextScopes.push(candScope);
          }
        }
        if (!matchedAny && (jType === "LEFT" || jType === "FULL")) {
          var padAliases = Object.assign({}, ls.aliases);
          padAliases[right.alias] = Object.assign({}, nullRight);
          nextScopes.push(makeRowScope(padAliases, Object.assign({}, nullRight, ls.flat), outerScope));
        }
      }

      if (jType === "RIGHT" || jType === "FULL") {
        var sampleAliases = scopes.length ? Object.keys(scopes[0].aliases) : [];
        for (var rj = 0; rj < right.rows.length; rj++) {
          if (rightMatched[rj]) continue;
          var rOnlyAliases = {};
          sampleAliases.forEach(function (ak) { rOnlyAliases[ak] = {}; });
          rOnlyAliases[right.alias] = Object.assign({}, right.rows[rj]);
          nextScopes.push(makeRowScope(rOnlyAliases, Object.assign({}, right.rows[rj]), outerScope));
        }
      }
      scopes = nextScopes;
    }
    return scopes;
  }

  /* ---- DML & Statement Runner ---- */
  function execStatement(toks, db) {
    var first = toks[0];
    if (!first) return null;
    if (isKw(first, "SELECT") || isKw(first, "WITH")) {
      return { kind: "table", res: runSelectQuery(toks, db, { ctes: {} }, null) };
    }
    if (isKw(first, "INSERT")) {
      var p = 1;
      if (isKw(toks[p], "INTO")) p++;
      var tName = toks[p++].v.toLowerCase();
      var tbl = db[tName];
      if (!tbl) throw new Error("Unknown table: " + tName);
      var targetCols = tbl.cols.slice();
      if (isP(toks[p], "(")) {
        var cEnd = findMatchingParen(toks, p);
        targetCols = splitByTopComma(toks.slice(p + 1, cEnd)).map(function (c) { return c[0].v; });
        p = cEnd + 1;
      }
      if (!isKw(toks[p++], "VALUES")) throw new Error("Expected VALUES in INSERT");
      var vGroups = [], vp = p;
      while (vp < toks.length) {
        if (!isP(toks[vp], "(")) break;
        var vEnd = findMatchingParen(toks, vp);
        var vals = splitByTopComma(toks.slice(vp + 1, vEnd)).map(function (e) {
          return evalExpr(parseExpression(e), makeRowScope({}, {}, null), db, { ctes: {} }, null);
        });
        vGroups.push(vals);
        vp = vEnd + 1;
        if (isP(toks[vp], ",")) vp++; else break;
      }
      vGroups.forEach(function (vals) {
        var row = {};
        tbl.cols.forEach(function (c) { row[c] = null; });
        targetCols.forEach(function (c, i) { row[c] = vals[i] !== undefined ? vals[i] : null; });
        tbl.rows.push(row);
      });
      return { kind: "msg", text: vGroups.length + " row(s) inserted into " + tName + "." };
    }
    if (isKw(first, "UPDATE")) {
      var upName = toks[1].v.toLowerCase();
      var utbl = db[upName];
      if (!utbl) throw new Error("Unknown table: " + upName);
      if (!isKw(toks[2], "SET")) throw new Error("Expected SET");
      var wPos = -1;
      for (var wi = 3; wi < toks.length; wi++) if (isKw(toks[wi], "WHERE")) { wPos = wi; break; }
      var assigns = splitByTopComma(toks.slice(3, wPos === -1 ? toks.length : wPos)).map(function (a) {
        return { col: a[0].v, ast: parseExpression(a.slice(2)) };
      });
      var wAst = wPos !== -1 ? parseExpression(toks.slice(wPos + 1)) : null;
      var cnt = 0;
      utbl.rows.forEach(function (r) {
        var sc = makeRowScope((function () { var o = {}; o[upName] = r; return o; })(), r, null);
        if (!wAst || isTruthy(evalExpr(wAst, sc, db, { ctes: {} }, null))) {
          assigns.forEach(function (as) { r[as.col] = evalExpr(as.ast, sc, db, { ctes: {} }, null); });
          cnt++;
        }
      });
      return { kind: "msg", text: cnt + " row(s) updated in " + upName + "." };
    }
    if (isKw(first, "DELETE")) {
      var dp = 1; if (isKw(toks[dp], "FROM")) dp++;
      var dn = toks[dp++].v.toLowerCase();
      var dtbl = db[dn];
      if (!dtbl) throw new Error("Unknown table: " + dn);
      var dwAst = isKw(toks[dp], "WHERE") ? parseExpression(toks.slice(dp + 1)) : null;
      var before = dtbl.rows.length;
      dtbl.rows = dtbl.rows.filter(function (r) {
        var sc = makeRowScope((function () { var o = {}; o[dn] = r; return o; })(), r, null);
        return dwAst ? !isTruthy(evalExpr(dwAst, sc, db, { ctes: {} }, null)) : false;
      });
      return { kind: "msg", text: (before - dtbl.rows.length) + " row(s) deleted from " + dn + "." };
    }
    throw new Error("Supported statements: SELECT, WITH (CTE), INSERT, UPDATE, DELETE.");
  }

  function runSqlScript(sql, db) {
    var toks = tokenize(sql);
    var stmts = splitTopLevelStatements(toks);
    if (stmts.length === 0) throw new Error("Enter a SQL query to run.");
    var lastOut = null;
    var logs = [];
    for (var i = 0; i < stmts.length; i++) {
      lastOut = execStatement(stmts[i], db);
      if (lastOut && lastOut.kind === "msg") logs.push(lastOut.text);
    }
    if (lastOut && lastOut.kind === "msg") return { kind: "msg", text: logs.join(" ") };
    return lastOut;
  }

  /* ---- Playground UI Mount (#sql-playground) ---- */
  var PRESET_QUERIES = [
    {
      label: "2nd Highest Salary (DENSE_RANK)",
      sql: "WITH Ranked AS (\n  SELECT name, role, salary,\n         DENSE_RANK() OVER (ORDER BY salary DESC) AS drk\n  FROM employees\n)\nSELECT name, role, salary FROM Ranked WHERE drk = 2;"
    },
    {
      label: "Earning > Manager (Self Join)",
      sql: "SELECT e.name AS employee, e.salary AS emp_sal,\n       m.name AS manager, m.salary AS mgr_sal\nFROM employees e\nINNER JOIN employees m ON e.manager_id = m.emp_id\nWHERE e.salary > m.salary;"
    },
    {
      label: "Dept Avg > 85k (GROUP BY + HAVING)",
      sql: "SELECT d.dept_name, COUNT(*) AS headcount,\n       ROUND(AVG(e.salary), 0) AS avg_sal\nFROM employees e\nINNER JOIN departments d ON e.dept_id = d.dept_id\nGROUP BY d.dept_name\nHAVING AVG(e.salary) > 85000\nORDER BY avg_sal DESC;"
    },
    {
      label: "Running Investor Total (SUM OVER)",
      sql: "SELECT investor_name, tx_date, tx_type, amount,\n       SUM(amount) OVER (PARTITION BY investor_name ORDER BY tx_date) AS running_net\nFROM transactions\nORDER BY investor_name, tx_date;"
    },
    {
      label: "Dormant Funds (LEFT JOIN + NULL)",
      sql: "SELECT f.fund_id, f.fund_name, f.category\nFROM funds f\nLEFT JOIN transactions t ON f.fund_id = t.fund_id\nWHERE t.tx_id IS NULL;"
    },
    {
      label: "Duplicate Emails (HAVING > 1)",
      sql: "SELECT email, COUNT(*) AS occurrences\nFROM employees\nWHERE email IS NOT NULL\nGROUP BY email\nHAVING COUNT(*) > 1;"
    },
    {
      label: "NULL Handling (COUNT vs COALESCE)",
      sql: "SELECT COUNT(*) AS all_rows,\n       COUNT(email) AS non_null_emails,\n       COUNT(*) - COUNT(email) AS missing_emails\nFROM employees;"
    }
  ];

  function escHtml(s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function mountPlayground() {
    var mount = document.getElementById("sqlPlaygroundMount");
    if (!mount) return;
    var db = cloneSeedDb();

    var schemaHtml = Object.keys(db).map(function (tName) {
      return '<span style="display:inline-flex; align-items:center; gap:0.35rem; background:var(--subtle); border:1px solid var(--border-strong); border-radius:6px; padding:0.25rem 0.55rem; font-family:var(--mono); font-size:0.77rem;">' +
        '<strong style="color:var(--accent);">' + escHtml(tName) + '</strong><span>(' + escHtml(db[tName].cols.join(", ")) + ')</span></span>';
    }).join(" ");

    var presetBtns = PRESET_QUERIES.map(function (pq, idx) {
      return '<button type="button" class="btn" data-sql-preset="' + idx + '" style="font-size:0.77rem; padding:0.26rem 0.6rem;">' + escHtml(pq.label) + '</button>';
    }).join("");

    mount.innerHTML = [
      '<div style="display:flex; flex-wrap:wrap; gap:0.42rem; margin-bottom:0.75rem;">' + schemaHtml + '</div>',
      '<div style="display:flex; flex-wrap:wrap; gap:0.38rem; margin-bottom:0.7rem;">' + presetBtns + '</div>',
      '<textarea id="sqlEditorBox" rows="6" spellcheck="false" style="width:100%; font-family:var(--mono); font-size:0.88rem; padding:0.75rem 0.9rem; border-radius:8px; border:1px solid var(--border-strong); background:var(--subtle); color:var(--text); line-height:1.55; resize:vertical;">' + escHtml(PRESET_QUERIES[0].sql) + '</textarea>',
      '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.55rem; margin:0.65rem 0 0.85rem;">',
        '<button type="button" class="btn btn-primary" id="sqlRunBtn">Run Query (Ctrl+Enter)</button>',
        '<button type="button" class="btn" id="sqlResetDbBtn">Reset Sample DB</button>',
        '<span id="sqlMetaBadge" style="font-family:var(--mono); font-size:0.8rem; color:var(--muted);">Ready &bull; Offline Relational Engine</span>',
      '</div>',
      '<div id="sqlResultMount" class="table-scroll"></div>'
    ].join("");

    var editor = document.getElementById("sqlEditorBox");
    var runBtn = document.getElementById("sqlRunBtn");
    var resetBtn = document.getElementById("sqlResetDbBtn");
    var badge = document.getElementById("sqlMetaBadge");
    var outMount = document.getElementById("sqlResultMount");

    function executeCurrent() {
      var t0 = Date.now();
      try {
        var out = runSqlScript(editor.value, db);
        var dt = Math.max(1, Date.now() - t0);
        if (out.kind === "msg") {
          badge.textContent = "OK (" + dt + " ms)";
          outMount.innerHTML = '<div style="padding:0.7rem 0.95rem; border-radius:8px; background:var(--accent-bg); border:1px solid var(--accent-border); color:var(--text); font-family:var(--mono); font-size:0.85rem;">' + escHtml(out.text) + '</div>';
          return;
        }
        var res = out.res;
        badge.textContent = res.rows.length + " row(s) in " + dt + " ms";
        if (res.rows.length === 0) {
          outMount.innerHTML = '<div style="padding:0.7rem 0.95rem; border-radius:8px; background:var(--subtle); border:1px solid var(--border-strong); color:var(--muted); font-size:0.86rem;">Query returned 0 rows (Columns: ' + escHtml(res.cols.join(", ")) + ').</div>';
          return;
        }
        var th = res.cols.map(function (c) { return "<th>" + escHtml(c) + "</th>"; }).join("");
        var tb = res.rows.map(function (r) {
          return "<tr>" + res.cols.map(function (c) {
            var v = r[c];
            return "<td>" + (v === null || v === undefined ? '<em style="color:var(--muted);">NULL</em>' : escHtml(v)) + "</td>";
          }).join("") + "</tr>";
        }).join("");
        outMount.innerHTML = "<table><thead><tr>" + th + "</tr></thead><tbody>" + tb + "</tbody></table>";
      } catch (err) {
        badge.textContent = "SQL Error";
        outMount.innerHTML = '<div style="padding:0.7rem 0.95rem; border-radius:8px; background:rgba(220,38,38,0.1); border:1px solid rgba(220,38,38,0.4); color:var(--text); font-family:var(--mono); font-size:0.84rem;">Error: ' + escHtml(err.message) + '</div>';
      }
    }

    mount.querySelectorAll("[data-sql-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.dataset.sqlPreset, 10);
        if (PRESET_QUERIES[idx]) {
          editor.value = PRESET_QUERIES[idx].sql;
          executeCurrent();
        }
      });
    });

    runBtn.addEventListener("click", executeCurrent);
    resetBtn.addEventListener("click", function () {
      db = cloneSeedDb();
      badge.textContent = "Database reset to initial sample state";
      executeCurrent();
    });
    editor.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        executeCurrent();
      }
    });

    executeCurrent();
  }

  /* Export engine cleanly for automated Node testing + auto-mount in browser */
  if (typeof window !== "undefined") {
    window.SQL_SANDBOX = { cloneSeedDb: cloneSeedDb, runSqlScript: runSqlScript };
  }
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountPlayground);
    else mountPlayground();
  }
})();
