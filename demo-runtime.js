(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/calculator.js
  var require_calculator = __commonJS({
    "src/calculator.js"(exports, module) {
      (function(root) {
        function percentDiscountCents(subtotalCents, percent) {
          const p = Number(percent);
          if (!Number.isFinite(p) || p < 0 || p > 100 || Math.abs(p * 100 - Math.round(p * 100)) > 1e-7) throw Error("\u0646\u0633\u0628\u0629 \u0627\u0644\u062E\u0635\u0645 \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 \u0628\u064A\u0646 0 \u0648100 \u0628\u0645\u0646\u0632\u0644\u062A\u064A\u0646 \u0639\u0634\u0631\u064A\u062A\u064A\u0646 \u0643\u062D\u062F \u0623\u0642\u0635\u0649");
          return Math.round(subtotalCents * Math.round(p * 100) / 1e4);
        }
        function calculate(a, op, b) {
          let n;
          switch (op) {
            case "+":
              n = a + b;
              break;
            case "\u2212":
              n = a - b;
              break;
            case "\xD7":
              n = a * b;
              break;
            case "\xF7":
              if (b === 0) throw Error("Division by zero");
              n = a / b;
              break;
            case "^":
              n = Math.pow(a, b);
              break;
            case "mod":
              if (b === 0) throw Error("Division by zero");
              n = a % b;
              break;
            default:
              n = b;
          }
          if (!Number.isFinite(n)) throw Error("Invalid result");
          return n;
        }
        function unary(n, op, angle2 = "DEG") {
          const rad = angle2 === "DEG" ? n * Math.PI / 180 : n;
          const fromRad = (x) => angle2 === "DEG" ? x * 180 / Math.PI : x;
          let v;
          switch (op) {
            case "sqrt":
              v = Math.sqrt(n);
              break;
            case "square":
              v = n * n;
              break;
            case "inverse":
              v = 1 / n;
              break;
            case "ln":
              v = Math.log(n);
              break;
            case "log":
              v = Math.log10(n);
              break;
            case "exp":
              v = Math.exp(n);
              break;
            case "sin":
              v = Math.sin(rad);
              break;
            case "cos":
              v = Math.cos(rad);
              break;
            case "tan":
              if (Math.abs(Math.cos(rad)) < 1e-14) throw Error("Invalid result");
              v = Math.tan(rad);
              break;
            case "asin":
              v = fromRad(Math.asin(n));
              break;
            case "acos":
              v = fromRad(Math.acos(n));
              break;
            case "atan":
              v = fromRad(Math.atan(n));
              break;
            case "factorial":
              if (!Number.isInteger(n) || n < 0 || n > 170) throw Error("Invalid factorial");
              v = 1;
              for (let i = 2; i <= n; i++) v *= i;
              break;
            default:
              throw Error("Unknown operation");
          }
          if (!Number.isFinite(v)) throw Error("Invalid result");
          return ["sin", "cos", "tan"].includes(op) && Math.abs(v) < 1e-14 ? 0 : v;
        }
        function evaluateExpression(input, angle2 = "DEG") {
          const source = String(input).replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").trim();
          if (!source || source.length > 300) throw Error("Invalid expression");
          const tokens = source.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[()+\-*/^%!]/gi) || [];
          if (tokens.join("").toLowerCase() !== source.replace(/\s/g, "").toLowerCase()) throw Error("Invalid expression");
          let i = 0, depth = 0;
          const peek = () => tokens[i]?.toLowerCase();
          function primary() {
            if (++depth > 60) throw Error("Expression too deep");
            let t = peek(), v;
            if (t === "(") {
              i++;
              v = sum();
              if (peek() !== ")") throw Error("Missing parenthesis");
              i++;
            } else if (t === "pi" || t === "e") {
              i++;
              v = t === "pi" ? Math.PI : Math.E;
            } else if (t && /^[a-z]+$/.test(t)) {
              i++;
              if (peek() !== "(") throw Error("Expected function argument");
              i++;
              const arg = sum();
              if (peek() !== ")") throw Error("Missing parenthesis");
              i++;
              v = t === "abs" ? Math.abs(arg) : unary(arg, { sqrt: "sqrt", sin: "sin", cos: "cos", tan: "tan", asin: "asin", acos: "acos", atan: "atan", ln: "ln", log: "log", exp: "exp" }[t], angle2);
            } else if (t && /^(?:\d|\.)/.test(t)) {
              i++;
              v = Number(t);
            } else throw Error("Expected number");
            while (peek() === "!" || peek() === "%") {
              const op = peek();
              i++;
              v = op === "!" ? unary(v, "factorial") : v / 100;
            }
            depth--;
            if (!Number.isFinite(v)) throw Error("Invalid result");
            return v;
          }
          function power() {
            let v = primary();
            if (peek() === "^") {
              i++;
              v = calculate(v, "^", signed());
            }
            return v;
          }
          function signed() {
            if (peek() === "+" || peek() === "-") {
              const op = peek();
              i++;
              const v = signed();
              return op === "-" ? -v : v;
            }
            return power();
          }
          function product() {
            let v = signed();
            while (["*", "/"].includes(peek()) || peek() === "mod") {
              const op = peek();
              i++;
              v = calculate(v, op === "*" ? "\xD7" : op === "/" ? "\xF7" : "mod", signed());
            }
            return v;
          }
          function sum() {
            let v = product();
            while (peek() === "+" || peek() === "-") {
              const op = peek();
              i++;
              v = calculate(v, op === "+" ? "+" : "\u2212", product());
            }
            return v;
          }
          const result = sum();
          if (i !== tokens.length || !Number.isFinite(result)) throw Error("Invalid expression");
          return result;
        }
        function financial(mode, amount, rate) {
          const a = Number(amount), r = Number(rate);
          if (!Number.isFinite(a) || !Number.isFinite(r) || a < 0 || r < 0) throw Error("Invalid amount");
          if ((mode === "discount" || mode === "margin") && r > 100 || mode === "margin" && r === 100) throw Error("Invalid rate");
          const adjustment = a * r / 100;
          switch (mode) {
            case "discount":
              return a - adjustment;
            case "tax":
            case "markup":
              return a + adjustment;
            case "margin":
              return a / (1 - r / 100);
            default:
              throw Error("Unknown mode");
          }
        }
        if (typeof module !== "undefined" && module.exports) {
          module.exports = { percentDiscountCents, calculate, unary, financial, evaluateExpression };
          return;
        }
        root.percentDiscountCents = percentDiscountCents;
        let current = "0", stored = null, operator = null, fresh = true, memory = 0, angle = "DEG", history = [], expression = "", panel = "standard";
        const by = (id) => document.getElementById(id);
        const tidy = (n) => {
          if (!Number.isFinite(n)) throw Error("Invalid result");
          return String(Number(n.toPrecision(13)));
        };
        const tr = (s) => typeof root.translateUI === "function" ? root.translateUI(s) : s;
        function paint() {
          by("calculatorDisplay").textContent = current;
          by("calculatorExpression").textContent = expression || " ";
          by("calculatorMemory").textContent = memory !== 0 ? "M: " + tidy(memory) : "";
          by("calculatorAngleValue").textContent = angle;
          document.querySelectorAll(".calc-angle-value").forEach((n) => n.textContent = angle);
        }
        function record(expr, result) {
          history.unshift({ expr, result });
          history = history.slice(0, 40);
          renderHistory();
        }
        function renderHistory() {
          const list = by("calculatorHistoryList");
          if (!list) return;
          list.replaceChildren();
          if (!history.length) {
            const p = document.createElement("p");
            p.textContent = tr("\u0644\u0627 \u062A\u0648\u062C\u062F \u062D\u0633\u0627\u0628\u0627\u062A \u0628\u0639\u062F");
            list.append(p);
            return;
          }
          for (const h of history) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "calc-history-item";
            const e = document.createElement("small");
            e.textContent = h.expr;
            const v = document.createElement("strong");
            v.textContent = h.result;
            b.append(e, v);
            b.onclick = () => {
              current = h.result;
              stored = null;
              operator = null;
              fresh = true;
              expression = h.expr;
              showPanel("standard");
              paint();
            };
            list.append(b);
          }
        }
        function showPanel(p) {
          panel = p;
          by("calculatorStandard").hidden = ["history", "finance", "expression"].includes(p);
          by("calculatorScientific").hidden = p !== "scientific";
          by("calculatorHistory").hidden = p !== "history";
          by("calculatorFinance").hidden = p !== "finance";
          by("calculatorExpressionPanel").hidden = p !== "expression";
          document.querySelectorAll("[data-calc-panel]").forEach((b) => b.classList.toggle("active", b.dataset.calcPanel === p));
          if (p === "history") renderHistory();
        }
        function key(k) {
          try {
            if (/^\d$/.test(k)) {
              current = fresh || current === "Error" ? k : current === "0" ? k : current.length < 18 ? current + k : current;
              fresh = false;
              if (operator === null) expression = "";
            } else if (k === ".") {
              if (fresh || current === "Error") {
                current = "0";
                fresh = false;
              }
              if (!current.includes(".") && !current.includes("e")) current += ".";
            } else if (k === "C") {
              current = "0";
              stored = null;
              operator = null;
              fresh = true;
              expression = "";
            } else if (k === "CE") {
              current = "0";
              fresh = false;
            } else if (k === "\u232B") {
              if (!fresh) {
                current = current.slice(0, -1) || "0";
                if (current === "-") current = "0";
              }
            } else if (k === "\xB1") {
              current = tidy(-Number(current));
              fresh = false;
            } else if (k === "%") {
              let n = Number(current) / 100;
              if (stored !== null && ["+", "\u2212"].includes(operator)) n = stored * n;
              current = tidy(n);
              fresh = false;
            } else if (k === "angle") {
              angle = angle === "DEG" ? "RAD" : "DEG";
            } else if (k === "MC") {
              memory = 0;
            } else if (k === "MR") {
              current = tidy(memory);
              fresh = true;
            } else if (k === "M+") {
              memory = Number(tidy(memory + Number(current)));
              fresh = true;
            } else if (k === "M\u2212") {
              memory = Number(tidy(memory - Number(current)));
              fresh = true;
            } else if (k === "pi" || k === "e") {
              current = tidy(k === "pi" ? Math.PI : Math.E);
              fresh = false;
            } else if (["sqrt", "square", "inverse", "ln", "log", "exp", "sin", "cos", "tan", "asin", "acos", "atan", "factorial"].includes(k)) {
              const before = current;
              current = tidy(unary(Number(current), k, angle));
              expression = k + "(" + before + ")";
              fresh = operator === null;
              record(expression, current);
            } else if (["+", "\u2212", "\xD7", "\xF7", "^", "mod", "="].includes(k)) {
              if (operator !== null && !fresh) {
                const expr = stored + " " + operator + " " + current;
                current = tidy(calculate(stored, operator, Number(current)));
                if (k === "=") {
                  expression = expr;
                  record(expr, current);
                }
              }
              if (k === "=") {
                stored = null;
                operator = null;
                fresh = true;
              } else {
                stored = Number(current);
                operator = k;
                expression = stored + " " + k;
                fresh = true;
              }
            }
          } catch {
            current = "Error";
            stored = null;
            operator = null;
            fresh = true;
            expression = "";
          }
          paint();
        }
        function makeKey(label, k, cls = "") {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = label;
          b.className = cls;
          b.addEventListener("click", () => key(k));
          return b;
        }
        function init() {
          const add = (id, keys) => {
            const box = by(id);
            for (const item of keys) {
              const [label, k, cls] = Array.isArray(item) ? item : [item, item, ""];
              box.append(makeKey(label, k, cls));
            }
          };
          add("calculatorMemoryKeys", ["MC", "MR", "M+", "M\u2212"]);
          add("calculatorKeys", ["C", "CE", "\u232B", "\xF7", "7", "8", "9", "\xD7", "4", "5", "6", "\u2212", "1", "2", "3", "+", "\xB1", "0", ".", ["=", "=", "calc-equals"], "%"]);
          by("calculatorKeys").lastElementChild.remove();
          add("calculatorScientificKeys", [
            ["\u03C0", "pi"],
            ["e", "e"],
            ["x\xB2", "square"],
            ["\u221Ax", "sqrt"],
            ["1/x", "inverse"],
            ["x\u02B8", "^"],
            ["n!", "factorial"],
            ["mod", "mod"],
            ["%", "%"],
            ["sin", "sin"],
            ["cos", "cos"],
            ["tan", "tan"],
            ["sin\u207B\xB9", "asin"],
            ["cos\u207B\xB9", "acos"],
            ["tan\u207B\xB9", "atan"],
            ["ln", "ln"],
            ["log", "log"],
            ["e\u02E3", "exp"]
          ]);
          by("calculatorPercent").onclick = () => key("%");
          by("calculatorAngle").onclick = () => key("angle");
          by("calcExpressionAngle").onclick = () => key("angle");
          document.querySelectorAll("[data-calc-panel]").forEach((b) => b.onclick = () => showPanel(b.dataset.calcPanel));
          by("calculatorClearHistory").onclick = () => {
            history = [];
            renderHistory();
          };
          by("calculatorExpressionForm").onsubmit = (e) => {
            e.preventDefault();
            const expr = by("calcExpressionInput").value;
            try {
              current = tidy(evaluateExpression(expr, angle));
              expression = expr;
              stored = null;
              operator = null;
              fresh = true;
              by("calcExpressionResult").textContent = current;
              record(expr, current);
              paint();
            } catch {
              by("calcExpressionResult").textContent = tr("\u062A\u0639\u0628\u064A\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
            }
          };
          by("calculatorFinanceForm").onsubmit = (e) => {
            e.preventDefault();
            try {
              const mode = by("calcFinanceMode").value, a = by("calcFinanceAmount").value, r = by("calcFinanceRate").value;
              if (a === "" || r === "") throw Error();
              const result = tidy(financial(mode, a, r));
              by("calcFinanceResult").textContent = result;
              record(mode + " " + a + " / " + r + "%", result);
            } catch {
              by("calcFinanceResult").textContent = tr("\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u0628\u0644\u063A \u0648\u0627\u0644\u0646\u0633\u0628\u0629");
            }
          };
          by("calculatorModal").addEventListener("keydown", (e) => {
            if (e.target.matches("input,select,textarea")) return;
            const map = { "*": "\xD7", "/": "\xF7", "-": "\u2212", "Enter": "=", "Backspace": "\u232B", "Delete": "CE", "^": "^" };
            const k = map[e.key] || e.key;
            if (/^\d$/.test(k) || [".", "+", "\u2212", "\xD7", "\xF7", "=", "\u232B", "%", "CE", "^"].includes(k)) {
              if (e.key === "Enter" && e.target.tagName === "BUTTON") return;
              e.preventDefault();
              key(k);
            }
          });
        }
        root.openCalculator = function() {
          const modal = by("calculatorModal");
          if (!modal.dataset.ready) {
            init();
            modal.dataset.ready = "1";
          }
          showPanel("standard");
          paint();
          modal.showModal();
        };
      })(typeof window === "undefined" ? globalThis : window);
    }
  });

  // src/operations.cjs
  var require_operations = __commonJS({
    "src/operations.cjs"(exports, module) {
      var { percentDiscountCents } = require_calculator();
      function createOperations(db, { demo = true } = {}) {
        const run = (sql, ...args) => db.prepare(sql).run(...args);
        const all = (sql, ...args) => db.prepare(sql).all(...args);
        const one = (sql, ...args) => db.prepare(sql).get(...args);
        const now = () => (/* @__PURE__ */ new Date()).toISOString();
        const today = () => now().slice(0, 10);
        function transaction(fn) {
          db.exec("BEGIN IMMEDIATE");
          try {
            const r = fn();
            db.exec("COMMIT");
            return r;
          } catch (e) {
            db.exec("ROLLBACK");
            throw e;
          }
        }
        db.exec(
          "CREATE TABLE IF NOT EXISTS branches(id INTEGER PRIMARY KEY,name TEXT NOT NULL UNIQUE);CREATE TABLE IF NOT EXISTS branch_stock(branch_id INTEGER NOT NULL,product_id INTEGER NOT NULL,quantity INTEGER NOT NULL,minimum INTEGER NOT NULL,expiry TEXT NOT NULL,PRIMARY KEY(branch_id,product_id));CREATE TABLE IF NOT EXISTS app_meta(key TEXT PRIMARY KEY,value TEXT);CREATE TABLE IF NOT EXISTS proposals(id INTEGER PRIMARY KEY,product_id INTEGER NOT NULL,branch_id INTEGER NOT NULL,source_id INTEGER,quantity INTEGER NOT NULL,kind TEXT NOT NULL,status TEXT NOT NULL,created TEXT NOT NULL,reason TEXT NOT NULL);CREATE TABLE IF NOT EXISTS sales(id INTEGER PRIMARY KEY,product_id INTEGER NOT NULL,branch_id INTEGER NOT NULL,quantity INTEGER NOT NULL,total REAL NOT NULL,created TEXT NOT NULL,returned INTEGER NOT NULL DEFAULT 0);"
        );
        for (const [table, col, definition] of [["orders", "branch_id", "INTEGER NOT NULL DEFAULT 1"], ["orders", "status", "TEXT NOT NULL DEFAULT 'recorded'"], ["movements", "branch_id", "INTEGER NOT NULL DEFAULT 1"], ["proposals", "origin", "TEXT NOT NULL DEFAULT 'minimum'"], ["proposals", "target_quantity", "INTEGER"]]) {
          if (!all("PRAGMA table_info(" + table + ")").some((c) => c.name === col)) db.exec("ALTER TABLE " + table + " ADD COLUMN " + col + " " + definition);
        }
        db.exec("CREATE TABLE IF NOT EXISTS batches(id INTEGER PRIMARY KEY,branch_id INTEGER NOT NULL,product_id INTEGER NOT NULL,lot TEXT NOT NULL,expiry TEXT NOT NULL,quantity INTEGER NOT NULL,UNIQUE(branch_id,product_id,lot));");
        db.exec("CREATE TABLE IF NOT EXISTS medication_details(product_id INTEGER PRIMARY KEY,ingredient TEXT NOT NULL,strength TEXT NOT NULL,form TEXT NOT NULL,route TEXT NOT NULL,release_type TEXT NOT NULL,verified INTEGER NOT NULL DEFAULT 0);");
        for (const col of ["source", "reviewed_on"]) {
          if (!all("PRAGMA table_info(medication_details)").some((c) => c.name === col)) db.exec("ALTER TABLE medication_details ADD COLUMN " + col + " TEXT");
        }
        db.exec("CREATE TABLE IF NOT EXISTS suppliers(id INTEGER PRIMARY KEY,name TEXT NOT NULL UNIQUE,contact TEXT NOT NULL);CREATE TABLE IF NOT EXISTS invoices(id INTEGER PRIMARY KEY,supplier_id INTEGER NOT NULL,branch_id INTEGER NOT NULL,reference TEXT NOT NULL,amount REAL NOT NULL,due TEXT NOT NULL,created TEXT NOT NULL,UNIQUE(supplier_id,reference));CREATE TABLE IF NOT EXISTS settlements(id INTEGER PRIMARY KEY,invoice_id INTEGER NOT NULL,amount REAL NOT NULL,created TEXT NOT NULL);");
        db.exec("CREATE TABLE IF NOT EXISTS shifts(id INTEGER PRIMARY KEY,branch_id INTEGER NOT NULL,cashier TEXT NOT NULL,opened_at TEXT NOT NULL,closed_at TEXT,opening_cash REAL NOT NULL DEFAULT 0,cash_sales REAL NOT NULL DEFAULT 0,visa_sales REAL NOT NULL DEFAULT 0,returns_total REAL NOT NULL DEFAULT 0,discounts_total REAL NOT NULL DEFAULT 0,expected_cash REAL,counted_cash REAL,variance REAL,status TEXT NOT NULL DEFAULT 'open',note TEXT);");
        db.exec("CREATE TABLE IF NOT EXISTS customers(id INTEGER PRIMARY KEY,name TEXT NOT NULL,phone TEXT NOT NULL UNIQUE,allergies TEXT,chronic_notes TEXT,points INTEGER NOT NULL DEFAULT 0,visits INTEGER NOT NULL DEFAULT 0,total_spent REAL NOT NULL DEFAULT 0,created TEXT NOT NULL);");
        if (!all("PRAGMA table_info(sales)").some((c) => c.name === "allocation")) db.exec("ALTER TABLE sales ADD COLUMN allocation TEXT");
        for (const [table, col, definition] of [["products", "barcode", "TEXT"], ["products", "name_en", "TEXT"], ["products", "unit_cost", "REAL"], ["products", "category", "TEXT NOT NULL DEFAULT 'general'"], ["sales", "unit_cost", "REAL"], ["sales", "method", "TEXT NOT NULL DEFAULT 'legacy'"], ["sales", "receipt_id", "INTEGER"]]) {
          if (!all("PRAGMA table_info(" + table + ")").some((c) => c.name === col)) db.exec("ALTER TABLE " + table + " ADD COLUMN " + col + " " + definition);
        }
        for (const [ar, en, cat] of [["\u0628\u0627\u0631\u0627\u0633\u064A\u062A\u0627\u0645\u0648\u0644 500", "Paracetamol 500", "pain"], ["\u0641\u064A\u062A\u0627\u0645\u064A\u0646 \u0633\u064A", "Vitamin C", "vitamins"], ["\u0645\u062D\u0644\u0648\u0644 \u0645\u0644\u062D\u064A", "Saline Solution", "supplies"], ["\u0641\u064A\u062A\u0627\u0645\u064A\u0646 \u062F", "Vitamin D", "vitamins"], ["\u0634\u0627\u0634 \u0637\u0628\u064A", "Medical Gauze", "supplies"], ["\u0644\u0627\u0635\u0642 \u0637\u0628\u064A", "Medical Tape", "supplies"]]) {
          run("UPDATE products SET name_en=? WHERE name=? AND (name_en IS NULL OR name_en=?)", en, ar, "");
          run("UPDATE products SET category=? WHERE name=? AND category='general'", cat, ar);
        }
        const displayName = "p.name || ' / ' || COALESCE(NULLIF(p.name_en,''),'English name pending')";
        db.exec("UPDATE products SET barcode=sku WHERE barcode IS NULL; CREATE TABLE IF NOT EXISTS receipts(id INTEGER PRIMARY KEY,branch_id INTEGER NOT NULL,method TEXT NOT NULL,total REAL NOT NULL,tendered REAL NOT NULL,change_amount REAL NOT NULL,created TEXT NOT NULL);");
        for (const [col, def] of [["discount", "REAL NOT NULL DEFAULT 0"], ["discount_percent", "REAL"], ["subtotal", "REAL"], ["customer_name", "TEXT"], ["customer_phone", "TEXT"], ["customer_id", "INTEGER"], ["points_earned", "INTEGER NOT NULL DEFAULT 0"], ["points_redeemed", "INTEGER NOT NULL DEFAULT 0"], ["note", "TEXT"]]) {
          if (!all("PRAGMA table_info(receipts)").some((c) => c.name === col)) db.exec("ALTER TABLE receipts ADD COLUMN " + col + " " + def);
        }
        run("UPDATE receipts SET subtotal=total WHERE subtotal IS NULL");
        if (!one("SELECT value FROM app_meta WHERE key='branches_v1'")) transaction(() => {
          run("INSERT OR IGNORE INTO branches(id,name) VALUES(1,?)", "\u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u0631\u0626\u064A\u0633\u064A");
          run("INSERT INTO branch_stock(branch_id,product_id,quantity,minimum,expiry) SELECT 1,id,quantity,minimum,expiry FROM products");
          if (demo) {
            run("INSERT OR IGNORE INTO branches(id,name) VALUES(2,?)", "\u0641\u0631\u0639 \u062A\u062C\u0631\u064A\u0628\u064A \u062B\u0627\u0646\u064D");
            const rows = all("SELECT * FROM products ORDER BY id");
            for (let i = 0; i < rows.length; i++) {
              const p = rows[i];
              run("INSERT INTO branch_stock VALUES(?,?,?,?,?)", 2, p.id, i % 2 === 0 ? Math.max(p.minimum * 3, p.quantity) : Math.max(1, Math.floor(p.minimum / 2)), p.minimum, p.expiry);
            }
          }
          run("INSERT INTO app_meta VALUES(?,?)", "branches_v1", now());
        });
        if (!one("SELECT value FROM app_meta WHERE key='batches_v1'")) transaction(() => {
          run("INSERT INTO batches(branch_id,product_id,lot,expiry,quantity) SELECT branch_id,product_id,'OPENING',expiry,quantity FROM branch_stock");
          run("INSERT INTO app_meta VALUES(?,?)", "batches_v1", now());
        });
        function syncBatch(id, branch) {
          const v = one("SELECT COALESCE(SUM(quantity),0) quantity,MIN(CASE WHEN quantity>0 THEN expiry END) expiry FROM batches WHERE product_id=? AND branch_id=?", id, branch);
          run("UPDATE branch_stock SET quantity=?,expiry=COALESCE(?,expiry) WHERE product_id=? AND branch_id=?", v.quantity, v.expiry, id, branch);
        }
        function putBatch(id, branch, lot, expiry, quantity) {
          const existing = one("SELECT * FROM batches WHERE product_id=? AND branch_id=? AND lot=?", id, branch, lot);
          if (existing && existing.expiry !== expiry) throw Error("\u062A\u0627\u0631\u064A\u062E \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644\u0629 \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u0645\u062E\u062A\u0644\u0641");
          if (existing) run("UPDATE batches SET quantity=quantity+? WHERE id=?", quantity, existing.id);
          else run("INSERT INTO batches(branch_id,product_id,lot,expiry,quantity) VALUES(?,?,?,?,?)", branch, id, lot, expiry, quantity);
          syncBatch(id, branch);
        }
        function takeBatch(id, branch, quantity, allowExpired = false) {
          const rows = all("SELECT * FROM batches WHERE product_id=? AND branch_id=? AND quantity>0 ORDER BY expiry,id", id, branch).filter((b) => allowExpired || b.expiry > today());
          if (rows.reduce((n, b) => n + b.quantity, 0) < quantity) throw Error("\u0627\u0644\u0631\u0635\u064A\u062F \u0627\u0644\u0635\u0627\u0644\u062D \u063A\u064A\u0631 \u0643\u0627\u0641\u064D");
          const allocation = [];
          let left = quantity;
          for (const b of rows) {
            if (!left) break;
            const n = Math.min(left, b.quantity);
            run("UPDATE batches SET quantity=quantity-? WHERE id=?", n, b.id);
            allocation.push({ lot: b.lot, expiry: b.expiry, quantity: n });
            left -= n;
          }
          syncBatch(id, branch);
          return allocation;
        }
        const branches = () => all("SELECT * FROM branches ORDER BY id");
        const CATEGORIES = ["general", "pain", "vitamins", "antibiotics", "chronic", "respiratory", "digestive", "skincare", "supplies"];
        function stock(branch) {
          const sql = "SELECT p.id," + displayName + " name,p.name name_ar,p.name_en,p.category,p.sku,p.barcode,p.price,p.unit_cost,s.branch_id,b.name branch_name,s.quantity,s.minimum,s.expiry,m.ingredient,m.strength,m.form,m.route,m.release_type,m.verified,m.source,m.reviewed_on,COALESCE((SELECT SUM(z.quantity) FROM batches z WHERE z.product_id=p.id AND z.branch_id=s.branch_id AND z.expiry>date('now')),0) available FROM branch_stock s JOIN products p ON p.id=s.product_id JOIN branches b ON b.id=s.branch_id LEFT JOIN medication_details m ON m.product_id=p.id";
          return branch ? all(sql + " WHERE s.branch_id=? ORDER BY b.id,p.id", branch) : all(sql + " ORDER BY b.id,p.id");
        }
        function getStock(id, branch) {
          const p = stock(branch).find((x) => x.id === id);
          if (!p) throw Error("\u0627\u0644\u0635\u0646\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0627\u0644\u0641\u0631\u0639");
          return p;
        }
        function movement(id, branch, kind, amount2) {
          run("INSERT INTO movements(product_id,branch_id,kind,amount,created) VALUES(?,?,?,?,?)", id, branch, kind, amount2, now());
        }
        function change(id, branch, delta) {
          if (delta < 0) takeBatch(id, branch, -delta, true);
          else if (delta > 0) {
            const p = getStock(id, branch);
            putBatch(id, branch, "ADJ-" + p.expiry, p.expiry, delta);
          }
        }
        function number(v, min = 0) {
          const n = Number(v);
          if (v === null || v === void 0 || v === "" || !Number.isSafeInteger(n) || n < min) throw Error("\u0643\u0645\u064A\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
          return n;
        }
        function branchId(v) {
          const id = number(v ?? 1, 1);
          if (!one("SELECT id FROM branches WHERE id=?", id)) throw Error("\u0627\u0644\u0641\u0631\u0639 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");
          return id;
        }
        function amount(v) {
          const n = Number(v);
          if (!Number.isFinite(n) || n <= 0 || Math.abs(Math.round(n * 100) - n * 100) > 1e-6) throw Error("\u0642\u064A\u0645\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
          return n;
        }
        function addSupplier(d) {
          const name = String(d.name || "").trim();
          if (!name || name.length > 120) throw Error("\u0627\u0633\u0645 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
          run("INSERT INTO suppliers(name,contact) VALUES(?,?)", name, String(d.contact || "").slice(0, 150));
        }
        function addInvoice(d) {
          const sid = number(d.supplier_id, 1), branch = branchId(d.branch_id), ref = String(d.reference || "").trim(), due = String(d.due || "");
          if (!one("SELECT id FROM suppliers WHERE id=?", sid) || !ref || !/^\d{4}-\d{2}-\d{2}$/.test(due) || Number.isNaN(Date.parse(due))) throw Error("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
          run("INSERT INTO invoices(supplier_id,branch_id,reference,amount,due,created) VALUES(?,?,?,?,?,?)", sid, branch, ref, amount(d.amount), due, now());
        }
        function settle(d) {
          return transaction(() => {
            const id = number(d.id, 1), inv = one("SELECT * FROM invoices WHERE id=?", id);
            if (!inv) throw Error("\u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629");
            const paid = one("SELECT COALESCE(SUM(amount),0) n FROM settlements WHERE invoice_id=?", id).n, n = amount(d.amount);
            if (Math.round((paid + n) * 100) > Math.round(inv.amount * 100)) throw Error("\u0627\u0644\u0642\u064A\u0645\u0629 \u062A\u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062A\u0628\u0642\u064A");
            run("INSERT INTO settlements(invoice_id,amount,created) VALUES(?,?,?)", id, n, now());
          });
        }
        function report(rows = stock()) {
          const limit = new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10);
          const low = rows.filter((p) => p.available < p.minimum), expiry = rows.filter((p) => p.quantity > 0 && p.expiry <= limit);
          return { low, expiry, total: rows.length, units: rows.reduce((a, p) => a + p.quantity, 0), value: rows.reduce((a, p) => a + p.quantity * p.price, 0), suggestions: low.map((p) => ({ id: p.id, branch_id: p.branch_id, quantity: p.minimum - p.available })) };
        }
        function scan() {
          const rows = stock(), r = report(rows);
          for (const p of r.low) {
            if (one("SELECT id FROM proposals WHERE product_id=? AND branch_id=? AND status='pending'", p.id, p.branch_id)) continue;
            const outstanding = one("SELECT COALESCE(SUM(quantity),0) n FROM orders WHERE product_id=? AND branch_id=? AND status IN ('approved','recorded')", p.id, p.branch_id).n;
            const need = p.minimum - p.available - outstanding;
            if (need <= 0 || one("SELECT id FROM proposals WHERE product_id=? AND branch_id=? AND status='rejected' AND quantity=?", p.id, p.branch_id, need)) continue;
            const source = rows.filter((x) => x.id === p.id && x.branch_id !== p.branch_id && x.available - x.minimum >= need).sort((a, b) => b.available - b.minimum - (a.available - a.minimum))[0];
            const kind = source ? "transfer" : "purchase";
            const reason = source ? "\u0641\u0627\u0626\u0636 \u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u0645\u0635\u062F\u0631 \u064A\u063A\u0637\u064A \u0627\u0644\u0646\u0642\u0635 \u0645\u0639 \u0627\u0644\u062D\u0641\u0627\u0638 \u0639\u0644\u0649 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649." : "\u0627\u0644\u0631\u0635\u064A\u062F \u0623\u0642\u0644 \u0645\u0646 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0648\u0644\u0627 \u064A\u0648\u062C\u062F \u0641\u0627\u0626\u0636 \u0643\u0627\u0641\u064D \u0641\u064A \u0641\u0631\u0639 \u0622\u062E\u0631.";
            run("INSERT INTO proposals(product_id,branch_id,source_id,quantity,kind,status,created,reason) VALUES(?,?,?,?,?,?,?,?)", p.id, p.branch_id, source?.branch_id ?? null, need, kind, "pending", now(), reason);
          }
          run("INSERT INTO reports(created,payload) VALUES(?,?)", now(), JSON.stringify(r));
          return r;
        }
        function proposals() {
          return all("SELECT q.*," + displayName + " name,b.name branch_name,s.name source_name FROM proposals q JOIN products p ON p.id=q.product_id JOIN branches b ON b.id=q.branch_id LEFT JOIN branches s ON s.id=q.source_id ORDER BY q.id DESC");
        }
        function decide(id, decision) {
          return transaction(() => {
            const q = one("SELECT * FROM proposals WHERE id=?", number(id, 1));
            if (!q || q.status !== "pending") throw Error("\u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D \u063A\u064A\u0631 \u0645\u062A\u0627\u062D");
            if (decision === "reject") {
              run("UPDATE proposals SET status='rejected' WHERE id=?", id);
              return;
            }
            if (decision !== "approve") throw Error("\u0642\u0631\u0627\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
            const target = getStock(q.product_id, q.branch_id);
            if (q.origin === "minimum") {
              if (target.available >= target.minimum) throw Error("\u0644\u0645 \u064A\u0639\u062F \u0627\u0644\u0641\u0631\u0639 \u0628\u062D\u0627\u062C\u0629 \u0625\u0644\u0649 \u062A\u0648\u0631\u064A\u062F");
              if (q.quantity > target.minimum - target.available) throw Error("\u062A\u063A\u064A\u0631 \u0645\u0642\u062F\u0627\u0631 \u0627\u0644\u0646\u0642\u0635\u060C \u0623\u0639\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629");
            } else if (q.origin === "forecast") {
              const incoming = one("SELECT COALESCE(SUM(quantity),0) n FROM orders WHERE product_id=? AND branch_id=? AND status IN ('approved','recorded')", q.product_id, q.branch_id).n;
              if (q.quantity > Number(q.target_quantity) - target.available - incoming) throw Error("\u062A\u063A\u064A\u0631 \u0627\u0644\u0631\u0635\u064A\u062F \u0623\u0648 \u0627\u0644\u0648\u0627\u0631\u062F\u060C \u0623\u0639\u062F \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0648\u0642\u0639");
            }
            if (q.kind === "transfer") {
              const source = getStock(q.product_id, q.source_id);
              if (source.available - source.minimum < q.quantity) throw Error("\u0627\u0644\u0641\u0627\u0626\u0636 \u0627\u0644\u0645\u062A\u0627\u062D \u0644\u0645 \u064A\u0639\u062F \u0643\u0627\u0641\u064A\u064B\u0627");
              const allocation = takeBatch(q.product_id, q.source_id, q.quantity);
              for (const b of allocation) putBatch(q.product_id, q.branch_id, b.lot, b.expiry, b.quantity);
              movement(q.product_id, q.source_id, "\u062A\u062D\u0648\u064A\u0644 \u0635\u0627\u062F\u0631", -q.quantity);
              movement(q.product_id, q.branch_id, "\u062A\u062D\u0648\u064A\u0644 \u0648\u0627\u0631\u062F", q.quantity);
            } else run("INSERT INTO orders(product_id,quantity,created,branch_id,status) VALUES(?,?,?,?,?)", q.product_id, q.quantity, now(), q.branch_id, "approved");
            run("UPDATE proposals SET status='approved' WHERE id=?", id);
          });
        }
        function addBranch(name) {
          name = String(name || "").trim();
          if (!name || name.length > 100) throw Error("\u0627\u0633\u0645 \u0641\u0631\u0639 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
          return run("INSERT INTO branches(name) VALUES(?)", name).lastInsertRowid;
        }
        function addProduct(d) {
          return transaction(() => {
            const branch = branchId(d.branch_id), name = String(d.name || "").trim(), sku = String(d.sku || "").trim(), price = Number(d.price);
            const quantity = number(d.quantity), minimum = number(d.minimum);
            const cat = CATEGORIES.includes(d.category) ? d.category : "general";
            const unitCost = d.unit_cost === "" || d.unit_cost == null ? null : Number(d.unit_cost);
            if (unitCost !== null && (!Number.isFinite(unitCost) || unitCost < 0)) throw Error("\u062A\u0643\u0644\u0641\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
            if (!name || !sku || !Number.isFinite(price) || price < 0 || !/^\d{4}-\d{2}-\d{2}$/.test(d.expiry) || Number.isNaN(Date.parse(d.expiry))) throw Error("\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
            let p = one("SELECT * FROM products WHERE sku=?", sku);
            if (!p) {
              const en = String(d.name_en || "").trim();
              validateNames(name, en);
              const barcode = String(d.barcode || sku).trim();
              if (!barcode || barcode.length > 100) throw Error("\u0628\u0627\u0631\u0643\u0648\u062F \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
              if (one("SELECT id FROM products WHERE barcode=?", barcode)) throw Error("\u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062F \u0645\u0633\u062A\u062E\u062F\u0645 \u0644\u0635\u0646\u0641 \u0622\u062E\u0631");
              const id = run("INSERT INTO products(name,name_en,category,sku,quantity,minimum,expiry,price,unit_cost,barcode) VALUES(?,?,?,?,?,?,?,?,?,?)", name, en, cat, sku, quantity, minimum, d.expiry, price, unitCost, barcode).lastInsertRowid;
              p = { id: Number(id) };
            }
            if (one("SELECT product_id FROM branch_stock WHERE product_id=? AND branch_id=?", p.id, branch)) throw Error("\u0627\u0644\u0635\u0646\u0641 \u0645\u0633\u062C\u0644 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0641\u0631\u0639");
            run("INSERT INTO branch_stock VALUES(?,?,?,?,?)", branch, p.id, quantity, minimum, d.expiry);
            putBatch(p.id, branch, String(d.lot || "OPENING"), d.expiry, quantity);
            if (quantity > 0) movement(p.id, branch, "\u0631\u0635\u064A\u062F \u0627\u0641\u062A\u062A\u0627\u062D\u064A", quantity);
          });
        }
        function updateProduct(d) {
          return transaction(() => {
            const id = number(d.id, 1);
            if (!one("SELECT id FROM products WHERE id=?", id)) throw Error("\u0627\u0644\u0635\u0646\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");
            const ar = String(d.name || "").trim(), en = String(d.name_en || "").trim();
            validateNames(ar, en);
            const barcode = String(d.barcode || "").trim();
            if (!barcode || barcode.length > 100) throw Error("\u0628\u0627\u0631\u0643\u0648\u062F \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
            if (one("SELECT id FROM products WHERE barcode=? AND id<>?", barcode, id)) throw Error("\u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062F \u0645\u0633\u062A\u062E\u062F\u0645 \u0644\u0635\u0646\u0641 \u0622\u062E\u0631");
            const price = Number(d.price);
            if (!Number.isFinite(price) || price < 0) throw Error("\u0633\u0639\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
            const unitCost = d.unit_cost === "" || d.unit_cost == null ? null : Number(d.unit_cost);
            if (unitCost !== null && (!Number.isFinite(unitCost) || unitCost < 0)) throw Error("\u062A\u0643\u0644\u0641\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
            const cat = CATEGORIES.includes(d.category) ? d.category : "general";
            run("UPDATE products SET name=?,name_en=?,category=?,barcode=?,price=?,unit_cost=? WHERE id=?", ar, en, cat, barcode, price, unitCost, id);
            if (d.branch_id !== void 0 && d.minimum !== void 0) {
              const b = branchId(d.branch_id), min = number(d.minimum, 0);
              run("UPDATE branch_stock SET minimum=? WHERE product_id=? AND branch_id=?", min, id, b);
            }
          });
        }
        function addBatch(d) {
          return transaction(() => {
            const id = number(d.product_id ?? d.id, 1), branch = branchId(d.branch_id), q = number(d.quantity, 1);
            const lot = String(d.lot || "").trim(), expiry = String(d.expiry || "");
            getStock(id, branch);
            if (!lot || lot.length > 100 || !/^\d{4}-\d{2}-\d{2}$/.test(expiry) || Number.isNaN(Date.parse(expiry))) throw Error("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0634\u063A\u064A\u0644\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
            putBatch(id, branch, lot, expiry, q);
            movement(id, branch, "\u0625\u0636\u0627\u0641\u0629 \u062A\u0634\u063A\u064A\u0644\u0629", q);
          });
        }
        function transfer(d) {
          return transaction(() => {
            const id = number(d.product_id ?? d.id, 1), source = branchId(d.source_id), target = branchId(d.target_id), q = number(d.quantity, 1);
            if (source === target) throw Error("\u0627\u062E\u062A\u0631 \u0641\u0631\u0639\u064A\u0646 \u0645\u062E\u062A\u0644\u0641\u064A\u0646 \u0644\u0644\u062A\u062D\u0648\u064A\u0644");
            const s = getStock(id, source);
            if (q > s.available) throw Error("\u0627\u0644\u0631\u0635\u064A\u062F \u0627\u0644\u0635\u0627\u0644\u062D \u063A\u064A\u0631 \u0643\u0627\u0641\u064D");
            if (!one("SELECT product_id FROM branch_stock WHERE product_id=? AND branch_id=?", id, target)) {
              run("INSERT INTO branch_stock VALUES(?,?,?,?,?)", target, id, 0, s.minimum, s.expiry);
            }
            const allocation = takeBatch(id, source, q);
            for (const b of allocation) putBatch(id, target, b.lot, b.expiry, b.quantity);
            movement(id, source, "\u062A\u062D\u0648\u064A\u0644 \u0635\u0627\u062F\u0631", -q);
            movement(id, target, "\u062A\u062D\u0648\u064A\u0644 \u0648\u0627\u0631\u062F", q);
            return { allocation };
          });
        }
        function updateBranch(d) {
          const id = branchId(d.id), name = String(d.name || "").trim();
          if (!name || name.length > 100) throw Error("\u0627\u0633\u0645 \u0641\u0631\u0639 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
          run("UPDATE branches SET name=? WHERE id=?", name, id);
        }
        function updateSupplier(d) {
          const id = number(d.id, 1), name = String(d.name || "").trim();
          if (!one("SELECT id FROM suppliers WHERE id=?", id) || !name || name.length > 120) throw Error("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0648\u0631\u062F \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
          run("UPDATE suppliers SET name=?,contact=? WHERE id=?", name, String(d.contact || "").slice(0, 150), id);
        }
        function validateNames(ar, en) {
          if (!/[\u0600-\u06ff]/.test(ar) || !/[A-Za-z]/.test(en) || ar.length > 150 || en.length > 150) throw Error("\u0623\u062F\u062E\u0644 \u0627\u0633\u0645 \u0627\u0644\u0635\u0646\u0641 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629");
        }
        function setProductNames(d) {
          const id = number(d.id, 1), ar = String(d.name || "").trim(), en = String(d.name_en || "").trim();
          validateNames(ar, en);
          if (!one("SELECT id FROM products WHERE id=?", id)) throw Error("\u0627\u0644\u0635\u0646\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");
          run("UPDATE products SET name=?,name_en=? WHERE id=?", ar, en, id);
        }
        function count(d) {
          return transaction(() => {
            const id = number(d.id, 1), branch = branchId(d.branch_id), q = number(d.quantity), p = getStock(id, branch);
            if (d.batch_id) {
              const b = one("SELECT * FROM batches WHERE id=? AND product_id=? AND branch_id=?", number(d.batch_id, 1), id, branch);
              if (!b) throw Error("\u0627\u0644\u062A\u0634\u063A\u064A\u0644\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629");
              run("UPDATE batches SET quantity=? WHERE id=?", q, b.id);
              syncBatch(id, branch);
              movement(id, branch, "\u062C\u0631\u062F \u062A\u0634\u063A\u064A\u0644\u0629", q - b.quantity);
            } else {
              change(id, branch, q - p.quantity);
              movement(id, branch, "\u062C\u0631\u062F \u0641\u0639\u0644\u064A", q - p.quantity);
            }
          });
        }
        function order(d) {
          const id = number(d.id, 1), branch = branchId(d.branch_id), q = number(d.quantity, 1);
          getStock(id, branch);
          run("INSERT INTO orders(product_id,quantity,created,branch_id,status) VALUES(?,?,?,?,?)", id, q, now(), branch, "approved");
        }
        function receive(id, details = {}) {
          return transaction(() => {
            const o = one("SELECT * FROM orders WHERE id=?", number(id, 1));
            if (!o || !["approved", "recorded"].includes(o.status)) throw Error("\u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0644\u0644\u0627\u0633\u062A\u0644\u0627\u0645");
            const p = getStock(o.product_id, o.branch_id), lot = String(details.lot || "RECEIPT-" + id).trim(), expiry = details.expiry || p.expiry;
            if (!lot || lot.length > 100 || !/^\d{4}-\d{2}-\d{2}$/.test(expiry) || Number.isNaN(Date.parse(expiry)) || expiry <= today()) throw Error("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0634\u063A\u064A\u0644\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
            putBatch(o.product_id, o.branch_id, lot, expiry, o.quantity);
            movement(o.product_id, o.branch_id, "\u0627\u0633\u062A\u0644\u0627\u0645 \u062A\u0648\u0631\u064A\u062F", o.quantity);
            run("UPDATE orders SET status='received' WHERE id=?", id);
          });
        }
        function sale(d) {
          return transaction(() => {
            const id = number(d.id, 1), branch = branchId(d.branch_id), q = number(d.quantity, 1), p = getStock(id, branch);
            if (q > p.quantity) throw Error("\u0627\u0644\u0631\u0635\u064A\u062F \u063A\u064A\u0631 \u0643\u0627\u0641\u064D");
            const allocation = takeBatch(id, branch, q);
            movement(id, branch, "\u0628\u064A\u0639", -q);
            run("INSERT INTO sales(product_id,branch_id,quantity,total,created,allocation,unit_cost) VALUES(?,?,?,?,?,?,?)", id, branch, q, q * p.price, now(), JSON.stringify(allocation), p.unit_cost);
          });
        }
        function setBarcode(d) {
          const id = number(d.id, 1), barcode = String(d.barcode || "").trim();
          if (!barcode || barcode.length > 100 || !one("SELECT id FROM products WHERE id=?", id)) throw Error("\u0628\u0627\u0631\u0643\u0648\u062F \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
          if (one("SELECT id FROM products WHERE barcode=? AND id<>?", barcode, id)) throw Error("\u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062F \u0645\u0633\u062A\u062E\u062F\u0645 \u0644\u0635\u0646\u0641 \u0622\u062E\u0631");
          run("UPDATE products SET barcode=? WHERE id=?", barcode, id);
        }
        function setMedication(d) {
          const id = number(d.id, 1);
          if (!one("SELECT id FROM products WHERE id=?", id)) throw Error("\u0627\u0644\u0635\u0646\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");
          const values = ["ingredient", "strength", "form", "route", "release_type"].map((k) => String(d[k] || "").trim());
          if (values.some((v) => !v || v.length > 150)) throw Error("\u0623\u0643\u0645\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u0648\u0627\u0621 \u0645\u0646 \u0627\u0644\u0639\u0628\u0648\u0629 \u0623\u0648 \u0627\u0644\u0646\u0634\u0631\u0629 \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629");
          if (!["tablet", "capsule", "syrup", "solution", "cream", "ointment", "injection", "inhaler", "drops", "suppository", "other"].includes(values[2]) || !["oral", "topical", "intravenous", "intramuscular", "inhalation", "ophthalmic", "otic", "rectal", "other"].includes(values[3]) || !["immediate", "modified", "delayed", "not_applicable"].includes(values[4])) throw Error("\u0627\u062E\u062A\u0631 \u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u0637\u0631\u064A\u0642 \u0648\u0646\u0648\u0639 \u0627\u0644\u062A\u062D\u0631\u0631 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629");
          const verified = d.verified === "on" || d.verified === true, source = String(d.source || "").trim(), reviewed = String(d.reviewed_on || "");
          if (verified && (!source || source.length > 500 || !/^\d{4}-\d{2}-\d{2}$/.test(reviewed) || Number.isNaN(Date.parse(reviewed)) || reviewed > today())) throw Error("\u0623\u062F\u062E\u0644 \u0645\u0635\u062F\u0631 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0648\u062A\u0627\u0631\u064A\u062E\u0647\u0627");
          run("INSERT INTO medication_details(product_id,ingredient,strength,form,route,release_type,verified,source,reviewed_on) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(product_id) DO UPDATE SET ingredient=excluded.ingredient,strength=excluded.strength,form=excluded.form,route=excluded.route,release_type=excluded.release_type,verified=excluded.verified,source=excluded.source,reviewed_on=excluded.reviewed_on", id, ...values, verified ? 1 : 0, source.slice(0, 500), reviewed || null);
        }
        function setCost(d) {
          const id = number(d.id, 1), v = d.unit_cost;
          if (!one("SELECT id FROM products WHERE id=?", id)) throw Error("\u0627\u0644\u0635\u0646\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F");
          const cost = v === "" || v == null ? null : Number(v);
          if (cost !== null && (!Number.isFinite(cost) || cost < 0)) throw Error("\u062A\u0643\u0644\u0641\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
          run("UPDATE products SET unit_cost=? WHERE id=?", cost, id);
        }
        function openShift(d) {
          return transaction(() => {
            const branch = branchId(d.branch_id), cashier = String(d.cashier || "").trim();
            if (!cashier || cashier.length > 100) throw Error("\u0623\u062F\u062E\u0644 \u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0634\u064A\u0631");
            const existing = one("SELECT id FROM shifts WHERE branch_id=? AND status='open'", branch);
            if (existing) throw Error("\u062A\u0648\u062C\u062F \u0648\u0631\u062F\u064A\u0629 \u0645\u0641\u062A\u0648\u062D\u0629 \u0628\u0627\u0644\u0641\u0639\u0644 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0641\u0631\u0639");
            const opening = d.opening_cash === "" || d.opening_cash == null ? 0 : Number(d.opening_cash);
            if (!Number.isFinite(opening) || opening < 0) throw Error("\u0631\u0635\u064A\u062F \u0627\u0644\u0639\u0647\u062F\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
            const id = Number(run("INSERT INTO shifts(branch_id,cashier,opened_at,opening_cash,status,note) VALUES(?,?,?,?,'open',?)", branch, cashier, now(), Math.round(opening * 100) / 100, String(d.note || "").slice(0, 250) || null).lastInsertRowid);
            return one("SELECT s.*,b.name branch_name FROM shifts s JOIN branches b ON b.id=s.branch_id WHERE s.id=?", id);
          });
        }
        function closeShift(d) {
          return transaction(() => {
            const id = number(d.id, 1), s = one("SELECT * FROM shifts WHERE id=?", id);
            if (!s || s.status !== "open") throw Error("\u0627\u0644\u0648\u0631\u062F\u064A\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0644\u0644\u0625\u063A\u0644\u0627\u0642");
            const counted = Number(d.counted_cash);
            if (!Number.isFinite(counted) || counted < 0) throw Error("\u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0639\u062F\u0648\u062F \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
            const expected = Math.round((s.opening_cash + s.cash_sales - s.returns_total) * 100) / 100;
            const variance = Math.round((counted - expected) * 100) / 100;
            run("UPDATE shifts SET closed_at=?,expected_cash=?,counted_cash=?,variance=?,status='closed',note=COALESCE(?,note) WHERE id=?", now(), expected, Math.round(counted * 100) / 100, variance, String(d.note || "").trim().slice(0, 250) || null, id);
            return one("SELECT s.*,b.name branch_name FROM shifts s JOIN branches b ON b.id=s.branch_id WHERE s.id=?", id);
          });
        }
        function addCustomer(d) {
          const name = String(d.name || "").trim(), phone = String(d.phone || "").trim();
          if (!name || name.length > 120 || !phone || phone.length > 40) throw Error("\u0623\u062F\u062E\u0644 \u0627\u0633\u0645 \u0627\u0644\u0639\u0645\u064A\u0644 \u0648\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641");
          const allergies = String(d.allergies || "").trim().slice(0, 250) || null;
          const chronic = String(d.chronic_notes || "").trim().slice(0, 250) || null;
          const id = Number(run("INSERT INTO customers(name,phone,allergies,chronic_notes,created) VALUES(?,?,?,?,?)", name, phone, allergies, chronic, now()).lastInsertRowid);
          return one("SELECT * FROM customers WHERE id=?", id);
        }
        function updateCustomer(d) {
          const id = number(d.id, 1), name = String(d.name || "").trim(), phone = String(d.phone || "").trim();
          if (!one("SELECT id FROM customers WHERE id=?", id) || !name || !phone) throw Error("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0639\u0645\u064A\u0644 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
          run("UPDATE customers SET name=?,phone=?,allergies=?,chronic_notes=? WHERE id=?", name, phone, String(d.allergies || "").trim().slice(0, 250) || null, String(d.chronic_notes || "").trim().slice(0, 250) || null, id);
        }
        function checkout(d) {
          return transaction(() => {
            const branch = branchId(d.branch_id), method = d.method;
            if (!["cash", "visa"].includes(method) || !Array.isArray(d.items) || !d.items.length || d.items.length > 200) throw Error("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
            const quantities = /* @__PURE__ */ new Map();
            for (const item of d.items) {
              const id = number(item.id, 1), q = number(item.quantity, 1);
              quantities.set(id, number((quantities.get(id) || 0) + q, 1));
            }
            const lines = [...quantities].map(([id, quantity]) => {
              const p = getStock(id, branch);
              if (quantity > p.available) throw Error("\u0627\u0644\u0631\u0635\u064A\u062F \u0627\u0644\u0635\u0627\u0644\u062D \u063A\u064A\u0631 \u0643\u0627\u0641\u064D");
              return { id, name: p.name, price: p.price, unit_cost: p.unit_cost, quantity, lineCents: Math.round(p.price * 100) * quantity };
            });
            const subtotalCents = lines.reduce((n, l) => n + l.lineCents, 0);
            const rawDiscount = d.discount === void 0 || d.discount === "" || d.discount === null ? 0 : Number(d.discount);
            if (!Number.isFinite(rawDiscount) || rawDiscount < 0) throw Error("\u0642\u064A\u0645\u0629 \u0627\u0644\u062E\u0635\u0645 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
            let cust = null;
            if (d.customer_id) cust = one("SELECT * FROM customers WHERE id=?", number(d.customer_id, 1));
            else if (d.customer_phone && String(d.customer_phone).trim()) cust = one("SELECT * FROM customers WHERE phone=?", String(d.customer_phone).trim());
            const redeemPoints = d.redeem_points ? number(d.redeem_points, 0) : 0;
            if (redeemPoints > 0 && (!cust || redeemPoints > cust.points)) throw Error("\u0631\u0635\u064A\u062F \u0646\u0642\u0627\u0637 \u0627\u0644\u0648\u0644\u0627\u0621 \u063A\u064A\u0631 \u0643\u0627\u0641\u064D");
            const pointsDiscountCents = redeemPoints * 50;
            const hasPercent = d.discount_percent !== void 0 && d.discount_percent !== null && d.discount_percent !== "";
            if (hasPercent && rawDiscount !== 0) throw Error("\u0627\u062E\u062A\u0631 \u0646\u0633\u0628\u0629 \u0623\u0648 \u0645\u0628\u0644\u063A \u062E\u0635\u0645 \u0648\u0627\u062D\u062F\u064B\u0627");
            const manualCents = hasPercent ? percentDiscountCents(subtotalCents, d.discount_percent) : Math.round(rawDiscount * 100);
            const discountCents = manualCents + pointsDiscountCents;
            if (discountCents > subtotalCents) throw Error("\u0627\u0644\u062E\u0635\u0645 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629");
            const cents = subtotalCents - discountCents, total = cents / 100, subtotal = subtotalCents / 100, discount = discountCents / 100;
            const tenderCents = method === "cash" ? Math.round(Number(d.tendered) * 100) : cents;
            if (!Number.isSafeInteger(cents) || !Number.isSafeInteger(tenderCents) || tenderCents < cents) throw Error("\u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u0633\u062A\u0644\u0645 \u0623\u0642\u0644 \u0645\u0646 \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A");
            const changeAmount = (tenderCents - cents) / 100, tendered = tenderCents / 100;
            const customerName = String(d.customer_name || cust?.name || "").trim().slice(0, 100) || null;
            const customerPhone = String(d.customer_phone || cust?.phone || "").trim().slice(0, 40) || null;
            const note = String(d.note || "").trim().slice(0, 250) || null;
            const pointsEarned = cust ? Math.floor(total / 10) : 0;
            const created = now();
            const receipt_id = Number(run("INSERT INTO receipts(branch_id,method,subtotal,discount,total,tendered,change_amount,customer_name,customer_phone,customer_id,points_earned,points_redeemed,note,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)", branch, method, subtotal, discount, total, tendered, changeAmount, customerName, customerPhone, cust?.id ?? null, pointsEarned, redeemPoints, note, created).lastInsertRowid);
            if (hasPercent) run("UPDATE receipts SET discount_percent=? WHERE id=?", Number(d.discount_percent), receipt_id);
            let remainingDiscount = discountCents;
            lines.forEach((l, idx) => {
              const lineDiscount = subtotalCents === 0 ? 0 : idx === lines.length - 1 ? remainingDiscount : Math.min(remainingDiscount, Math.round(discountCents * l.lineCents / subtotalCents));
              remainingDiscount -= lineDiscount;
              const netCents = l.lineCents - lineDiscount;
              const allocation = takeBatch(l.id, branch, l.quantity);
              movement(l.id, branch, "\u0628\u064A\u0639", -l.quantity);
              run("INSERT INTO sales(product_id,branch_id,quantity,total,created,allocation,method,receipt_id,unit_cost) VALUES(?,?,?,?,?,?,?,?,?)", l.id, branch, l.quantity, netCents / 100, created, JSON.stringify(allocation), method, receipt_id, l.unit_cost);
              l.net = netCents / 100;
            });
            if (cust) run("UPDATE customers SET points=points-?+?,visits=visits+1,total_spent=ROUND(total_spent+?,2) WHERE id=?", redeemPoints, pointsEarned, total, cust.id);
            const open = one("SELECT id FROM shifts WHERE branch_id=? AND status='open'", branch);
            if (open) {
              if (method === "cash") run("UPDATE shifts SET cash_sales=ROUND(cash_sales+?,2),discounts_total=ROUND(discounts_total+?,2) WHERE id=?", total, discount, open.id);
              else run("UPDATE shifts SET visa_sales=ROUND(visa_sales+?,2),discounts_total=ROUND(discounts_total+?,2) WHERE id=?", total, discount, open.id);
            }
            return { receipt_id, branch_id: branch, method, subtotal, discount, discount_percent: hasPercent ? Number(d.discount_percent) : null, total, tendered, change: changeAmount, customer_name: customerName, customer_phone: customerPhone, customer_id: cust?.id ?? null, points_earned: pointsEarned, points_redeemed: redeemPoints, note, created, lines };
          });
        }
        function getReceipt(id) {
          const rid = number(id, 1);
          const r = one("SELECT r.*,b.name branch_name FROM receipts r JOIN branches b ON b.id=r.branch_id WHERE r.id=?", rid);
          if (!r) throw Error("\u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629");
          const lines = all("SELECT s.id,s.product_id," + displayName + " name,p.price,s.quantity,s.total,s.returned FROM sales s JOIN products p ON p.id=s.product_id WHERE s.receipt_id=? ORDER BY s.id", rid);
          return { ...r, change: r.change_amount, lines };
        }
        function returnSale(id) {
          return transaction(() => {
            const s = one("SELECT * FROM sales WHERE id=?", number(id, 1));
            if (!s || s.returned) throw Error("\u0627\u0644\u0628\u064A\u0639 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0644\u0644\u0625\u0631\u062C\u0627\u0639");
            getStock(s.product_id, s.branch_id);
            const allocation = s.allocation ? JSON.parse(s.allocation) : null;
            if (allocation) {
              for (const b of allocation) putBatch(s.product_id, s.branch_id, b.lot, b.expiry, b.quantity);
            } else change(s.product_id, s.branch_id, s.quantity);
            movement(s.product_id, s.branch_id, "\u0625\u0631\u062C\u0627\u0639 \u0628\u064A\u0639", s.quantity);
            run("UPDATE sales SET returned=1 WHERE id=?", id);
            const open = one("SELECT id FROM shifts WHERE branch_id=? AND status='open'", s.branch_id);
            if (open && s.method === "cash") run("UPDATE shifts SET returns_total=ROUND(returns_total+?,2) WHERE id=?", s.total, open.id);
          });
        }
        function csvCell(v) {
          let s = String(v ?? "").replace(/\r?\n/g, " ");
          if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
          return '"' + s.replace(/"/g, '""') + '"';
        }
        function exportCsv(kind, branch) {
          const b = branch ? branchId(branch) : null, st = state(b);
          let headers = [], rows = [];
          if (kind === "inventory") {
            headers = ["SKU", "Barcode", "Name AR", "Name EN", "Category", "Branch", "Quantity", "Available", "Minimum", "Expiry", "Price", "Unit Cost"];
            rows = st.products.map((p) => [p.sku, p.barcode || "", p.name_ar, p.name_en || "", p.category, p.branch_name, p.quantity, p.available, p.minimum, p.expiry, p.price, p.unit_cost ?? ""]);
          } else if (kind === "sales") {
            headers = ["ID", "Receipt", "Product", "Branch", "Quantity", "Total", "Method", "Returned", "Date"];
            rows = st.sales.map((s) => [s.id, s.receipt_id ?? "", s.name, s.branch_name, s.quantity, s.total, s.method, s.returned ? "yes" : "no", s.created]);
          } else if (kind === "movements") {
            headers = ["ID", "Product", "Branch", "Type", "Amount", "Date"];
            rows = st.moves.map((m) => [m.id, m.name, m.branch_name, m.kind, m.amount, m.created]);
          } else if (kind === "invoices") {
            headers = ["ID", "Supplier", "Branch", "Reference", "Amount", "Paid", "Remaining", "Due Date", "Created"];
            rows = st.invoices.map((i) => [i.id, i.supplier_name, i.branch_name, i.reference, i.amount, i.paid, Math.max(0, Math.round((i.amount - i.paid) * 100) / 100), i.due, i.created]);
          } else if (kind === "batches") {
            headers = ["ID", "Branch ID", "Product ID", "Lot", "Expiry", "Quantity"];
            rows = st.batches.map((x) => [x.id, x.branch_id, x.product_id, x.lot, x.expiry, x.quantity]);
          } else throw Error("\u0646\u0648\u0639 \u0627\u0644\u062A\u0635\u062F\u064A\u0631 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645");
          return "\uFEFF" + [headers, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n");
        }
        function state(branch) {
          const b = branch ? branchId(branch) : null, rows = stock(b), filter = b ? " WHERE t.branch_id=?" : "", args = b ? [b] : [];
          const ledger = (table) => all("SELECT t.*," + displayName + " name,b.name branch_name FROM " + table + " t JOIN products p ON p.id=t.product_id JOIN branches b ON b.id=t.branch_id" + filter + " ORDER BY t.id DESC LIMIT 100", ...args);
          const salesSummary = all("SELECT b.id branch_id,b.name branch_name,COUNT(*) transactions,COALESCE(SUM(t.quantity),0) units,COALESCE(SUM(t.total),0) revenue FROM sales t JOIN branches b ON b.id=t.branch_id WHERE t.returned=0" + (b ? " AND t.branch_id=?" : "") + " GROUP BY b.id ORDER BY revenue DESC", ...args);
          const audits = all("SELECT id,created,payload FROM reports ORDER BY id DESC LIMIT 20").map((r) => {
            const p = JSON.parse(r.payload);
            return { id: r.id, created: r.created, total: p.total, low: (p.low || []).length, expiry: (p.expiry || []).length };
          });
          const branchSummary = branches().map((b2) => {
            const items = stock(b2.id);
            return { ...b2, items: items.length, units: items.reduce((s, p) => s + p.quantity, 0), low: items.filter((p) => p.available < p.minimum).length, value: Math.round(items.reduce((s, p) => s + p.quantity * p.price, 0) * 100) / 100 };
          });
          const batches = b ? all("SELECT * FROM batches WHERE branch_id=? ORDER BY expiry,id", b) : all("SELECT * FROM batches ORDER BY expiry,id");
          const suppliers = all("SELECT * FROM suppliers ORDER BY name");
          const invoices = all("SELECT i.*,s.name supplier_name,b.name branch_name,COALESCE((SELECT SUM(t.amount) FROM settlements t WHERE t.invoice_id=i.id),0) paid FROM invoices i JOIN suppliers s ON s.id=i.supplier_id JOIN branches b ON b.id=i.branch_id" + (b ? " WHERE i.branch_id=?" : "") + " ORDER BY i.id DESC", ...args);
          const settlements = all("SELECT t.*,i.reference,i.branch_id,s.name supplier_name FROM settlements t JOIN invoices i ON i.id=t.invoice_id JOIN suppliers s ON s.id=i.supplier_id" + (b ? " WHERE i.branch_id=?" : "") + " ORDER BY t.id DESC LIMIT 100", ...args);
          const paymentSummary = all("SELECT method,COALESCE(SUM(total),0) revenue,COUNT(*) count FROM sales WHERE returned=0" + (b ? " AND branch_id=?" : "") + " GROUP BY method", ...args);
          const receipts = all("SELECT r.*,b.name branch_name,(SELECT COUNT(*) FROM sales s WHERE s.receipt_id=r.id) line_count,(SELECT COUNT(*) FROM sales s WHERE s.receipt_id=r.id AND s.returned=1) returned_count FROM receipts r JOIN branches b ON b.id=r.branch_id" + (b ? " WHERE r.branch_id=?" : "") + " ORDER BY r.id DESC LIMIT 50", ...args);
          const td = today();
          const d14 = new Date(Date.now() - 13 * 864e5).toISOString().slice(0, 10);
          const d30 = new Date(Date.now() - 29 * 864e5).toISOString().slice(0, 10);
          const dayBuckets = all("SELECT substr(created,1,10) day,COALESCE(SUM(total),0) revenue,COALESCE(SUM(quantity),0) units,COUNT(*) transactions,COALESCE(SUM(CASE WHEN unit_cost IS NOT NULL THEN total-quantity*unit_cost ELSE 0 END),0) profit FROM sales WHERE returned=0 AND substr(created,1,10)>=?" + (b ? " AND branch_id=?" : "") + " GROUP BY substr(created,1,10)", d14, ...args);
          const dailySales = [];
          for (let i = 13; i >= 0; i--) {
            const key = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10);
            const found = dayBuckets.find((x) => x.day === key);
            dailySales.push({ day: key, revenue: found ? Math.round(found.revenue * 100) / 100 : 0, units: found?.units || 0, transactions: found?.transactions || 0, profit: found ? Math.round(found.profit * 100) / 100 : 0 });
          }
          const topProducts = all("SELECT p.id," + displayName + " name,p.category,COALESCE(SUM(t.quantity),0) units,COALESCE(SUM(t.total),0) revenue FROM sales t JOIN products p ON p.id=t.product_id WHERE t.returned=0 AND substr(t.created,1,10)>=?" + (b ? " AND t.branch_id=?" : "") + " GROUP BY p.id ORDER BY revenue DESC LIMIT 8", d30, ...args);
          const rep = report(rows);
          const lim30 = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
          const lim90 = new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10);
          const activeBatches = batches.filter((x) => x.quantity > 0);
          const expiredUnits = activeBatches.filter((x) => x.expiry <= td).reduce((s, x) => s + x.quantity, 0);
          const expiring30 = activeBatches.filter((x) => x.expiry > td && x.expiry <= lim30).length;
          const expiring90 = activeBatches.filter((x) => x.expiry > td && x.expiry <= lim90).length;
          const todayStats = dailySales[dailySales.length - 1] || { revenue: 0, units: 0, transactions: 0, profit: 0 };
          const costValue = rows.reduce((s, p) => s + p.quantity * (p.unit_cost ?? 0), 0);
          const costedRetail = rows.filter((p) => p.unit_cost !== null).reduce((s, p) => s + p.quantity * p.price, 0);
          const outstandingDebt = invoices.reduce((s, i) => s + Math.max(0, i.amount - i.paid), 0);
          const overdueInvoices = invoices.filter((i) => i.amount - i.paid > 1e-3 && i.due < td).length;
          const props = proposals().filter((q) => !b || q.branch_id === b);
          const ordersList = ledger("orders");
          const kpis = {
            inventoryValue: Math.round(rep.value * 100) / 100,
            costValue: Math.round(costValue * 100) / 100,
            potentialMargin: Math.round((costedRetail - costValue) * 100) / 100,
            todayRevenue: todayStats.revenue,
            todayTransactions: todayStats.transactions,
            totalRevenue: Math.round(salesSummary.reduce((s, x) => s + x.revenue, 0) * 100) / 100,
            outstandingDebt: Math.round(outstandingDebt * 100) / 100,
            overdueInvoices,
            expiredUnits,
            expiring30,
            expiring90,
            lowCount: rep.low.length,
            pendingProposals: props.filter((q) => q.status === "pending").length,
            openOrders: ordersList.filter((o) => ["approved", "recorded"].includes(o.status)).length
          };
          const shifts = all("SELECT s.*,b.name branch_name FROM shifts s JOIN branches b ON b.id=s.branch_id" + (b ? " WHERE s.branch_id=?" : "") + " ORDER BY s.id DESC LIMIT 30", ...args);
          const customers = all("SELECT * FROM customers ORDER BY total_spent DESC, id DESC LIMIT 100");
          const heatRows = all("SELECT CAST(strftime('%w',created) AS INTEGER) dow, CAST(strftime('%H',created) AS INTEGER) hr, COUNT(*) cnt, COALESCE(SUM(total),0) rev FROM sales WHERE returned=0" + (b ? " AND branch_id=?" : "") + " GROUP BY dow,hr", ...args);
          return { paymentSummary, salesSummary, audits, branchSummary, batches, suppliers, invoices, settlements, receipts, dailySales, topProducts, kpis, shifts, customers, heatmap: heatRows, categories: CATEGORIES, branches: branches(), products: rows, report: rep, reviewed: one("SELECT created FROM reports ORDER BY id DESC LIMIT 1")?.created, orders: ordersList, moves: ledger("movements"), sales: ledger("sales"), proposals: props };
        }
        return { stock, report, scan, state, addBranch, updateBranch, addProduct, updateProduct, addBatch, transfer, count, order, receive, sale, returnSale, decide, addSupplier, updateSupplier, addInvoice, settle, checkout, getReceipt, exportCsv, setBarcode, setProductNames, setMedication, setCost, openShift, closeShift, addCustomer, updateCustomer };
      }
      module.exports = { createOperations };
    }
  });

  // src/insights.cjs
  var require_insights = __commonJS({
    "src/insights.cjs"(exports, module) {
      function createInsights(db, ops) {
        const all = (sql, ...args) => db.prepare(sql).all(...args);
        const one = (sql, ...args) => db.prepare(sql).get(...args);
        const run = (sql, ...args) => db.prepare(sql).run(...args);
        const day = (offset = 0) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);
        db.exec("CREATE TABLE IF NOT EXISTS shortage_reports(id INTEGER PRIMARY KEY,branch_id INTEGER NOT NULL,product_id INTEGER,note TEXT NOT NULL,created TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open');");
        function addReport(d) {
          const branch = Number(d.branch_id), product = d.product_id ? Number(d.product_id) : null, note = String(d.note || "").trim();
          const rows = ops.stock(branch);
          if (!Number.isSafeInteger(branch) || !one("SELECT id FROM branches WHERE id=?", branch) || !note || note.length > 500 || product && !rows.some((p) => p.id === product)) throw Error("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0628\u0644\u0627\u063A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
          return run("INSERT INTO shortage_reports(branch_id,product_id,note,created) VALUES(?,?,?,?)", branch, product, note, (/* @__PURE__ */ new Date()).toISOString()).lastInsertRowid;
        }
        function resolveReport(id) {
          const r = run("UPDATE shortage_reports SET status='resolved' WHERE id=? AND status='open'", Number(id));
          if (!r.changes) throw Error("\u0627\u0644\u0628\u0644\u0627\u063A \u063A\u064A\u0631 \u0645\u062A\u0627\u062D");
        }
        function propose(d) {
          const id = Number(d.id), branch = Number(d.branch_id);
          if (!Number.isSafeInteger(branch) || !one("SELECT id FROM branches WHERE id=?", branch)) throw Error("\u0627\u0644\u0641\u0631\u0639 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
          const p = calculate(branch).forecasts.find((x) => x.id === id);
          if (!p || p.suggested < 1) throw Error("\u0644\u0627 \u062A\u0648\u062C\u062F \u0643\u0645\u064A\u0629 \u0645\u0642\u062A\u0631\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627");
          if (one("SELECT id FROM proposals WHERE product_id=? AND branch_id=? AND status='pending'", id, branch)) throw Error("\u064A\u0648\u062C\u062F \u0627\u0642\u062A\u0631\u0627\u062D \u0645\u0639\u0644\u0642 \u0644\u0647\u0630\u0627 \u0627\u0644\u0635\u0646\u0641");
          const source = ops.stock().filter((x) => x.id === id && x.branch_id !== branch && x.available - x.minimum >= p.suggested).sort((a, b) => b.available - b.minimum - (a.available - a.minimum))[0];
          const reason = p.daily === null ? "\u0627\u0642\u062A\u0631\u0627\u062D \u062D\u0633\u0628 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0627\u0644\u0645\u0633\u062C\u0644 \u0644\u0639\u062F\u0645 \u0643\u0641\u0627\u064A\u0629 \u0633\u062C\u0644 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A." : "\u062A\u0642\u062F\u064A\u0631 \u0639\u0634\u0631\u0629 \u0623\u064A\u0627\u0645 \u0645\u0646 \u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u0627\u0644\u064A\u0648\u0645\u064A\u0629\u060C \u0645\u0639 \u0627\u062D\u062A\u0633\u0627\u0628 \u0627\u0644\u0631\u0635\u064A\u062F \u0648\u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629 \u0648\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649.";
          return run("INSERT INTO proposals(product_id,branch_id,source_id,quantity,kind,status,created,reason,origin,target_quantity) VALUES(?,?,?,?,?,?,?,?,?,?)", id, branch, source?.branch_id ?? null, p.suggested, source ? "transfer" : "purchase", "pending", (/* @__PURE__ */ new Date()).toISOString(), reason, "forecast", p.available + p.incoming + p.suggested).lastInsertRowid;
        }
        function draftFromText(text, branch) {
          if (!Number.isSafeInteger(Number(branch)) || !one("SELECT id FROM branches WHERE id=?", Number(branch))) throw Error("\u0627\u0644\u0641\u0631\u0639 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D");
          const rows = ops.stock(Number(branch)), lines = String(text || "").slice(0, 1e5).split(/\r?\n/).filter((x) => x.trim()).slice(0, 200);
          return lines.map((line) => {
            const lower = line.toLowerCase();
            const p = rows.find((x) => lower.split(/[^\p{L}\p{N}_-]+/u).includes(x.sku.toLowerCase()));
            const q = line.match(/(?:\bqty\b|\bquantity\b|كمية|عدد|[×x])\s*[:=]?\s*(\d+)/i) || line.match(/^\s*[^,;]+[,;]\s*(\d+)\s*(?:[,;]|$)/);
            return { line: line.slice(0, 300), id: p?.id ?? null, quantity: q ? Number(q[1]) : null };
          });
        }
        function draftOrders(d) {
          const branch = Number(d.branch_id), items = d.items;
          if (!Number.isSafeInteger(branch) || !one("SELECT id FROM branches WHERE id=?", branch) || !Array.isArray(items) || !items.length || items.length > 100) throw Error("\u0645\u0633\u0648\u062F\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
          const grouped = /* @__PURE__ */ new Map();
          for (const item of items) {
            const id = Number(item.id), q = Number(item.quantity);
            if (!Number.isSafeInteger(id) || !Number.isSafeInteger(q) || q < 1 || q > 1e5) throw Error("\u0631\u0627\u062C\u0639 \u0627\u0644\u0635\u0646\u0641 \u0648\u0627\u0644\u0643\u0645\u064A\u0629");
            grouped.set(id, (grouped.get(id) || 0) + q);
          }
          const rows = ops.stock(branch);
          if ([...grouped.keys()].some((id) => !rows.some((p) => p.id === id))) throw Error("\u0635\u0646\u0641 \u063A\u064A\u0631 \u0645\u0633\u062C\u0644 \u0641\u064A \u0627\u0644\u0641\u0631\u0639");
          db.exec("BEGIN IMMEDIATE");
          try {
            for (const [id, q] of grouped) {
              if (one("SELECT id FROM proposals WHERE product_id=? AND branch_id=? AND status='pending'", id, branch)) throw Error("\u064A\u0648\u062C\u062F \u0627\u0642\u062A\u0631\u0627\u062D \u0645\u0639\u0644\u0642 \u0644\u0623\u062D\u062F \u0627\u0644\u0623\u0635\u0646\u0627\u0641");
              run("INSERT INTO proposals(product_id,branch_id,quantity,kind,status,created,reason,origin) VALUES(?,?,?,'purchase','pending',?,?,'invoice')", id, branch, q, (/* @__PURE__ */ new Date()).toISOString(), "\u0645\u0633\u0648\u062F\u0629 \u0641\u0627\u062A\u0648\u0631\u0629 \u0645\u0648\u0631\u062F \u0631\u0627\u062C\u0639\u0647\u0627 \u0627\u0644\u0645\u0648\u0638\u0641.");
            }
            db.exec("COMMIT");
            return grouped.size;
          } catch (e) {
            db.exec("ROLLBACK");
            throw e;
          }
        }
        function calculate(branch) {
          const rows = ops.stock(branch), start = day(-27), today = day();
          const sales = all("SELECT product_id,branch_id,substr(created,1,10) date,SUM(quantity) units,SUM(total) revenue,COUNT(*) transactions,SUM(CASE WHEN unit_cost IS NOT NULL THEN total-quantity*unit_cost END) profit,SUM(CASE WHEN unit_cost IS NOT NULL THEN 1 ELSE 0 END) costed FROM sales WHERE returned=0 AND created>=? GROUP BY product_id,branch_id,substr(created,1,10)", start);
          const outstanding = all("SELECT product_id,branch_id,SUM(quantity) quantity FROM orders WHERE status IN ('approved','recorded') GROUP BY product_id,branch_id");
          const pending = all("SELECT product_id,branch_id FROM proposals WHERE status='pending'");
          const batches = all("SELECT * FROM batches WHERE quantity>0 ORDER BY expiry,id");
          const forecasts = rows.map((p) => {
            const history = sales.filter((s) => s.product_id === p.id && s.branch_id === p.branch_id);
            const first = history.map((s) => s.date).sort()[0];
            const days = first ? Math.min(28, Math.floor((Date.parse(today) - Date.parse(first)) / 864e5) + 1) : 0;
            const units = history.reduce((n, s) => n + s.units, 0), enough = days >= 7 && history.length >= 3;
            const daily = enough ? units / days : null;
            const incoming = outstanding.find((o) => o.product_id === p.id && o.branch_id === p.branch_id)?.quantity || 0;
            const target = enough ? Math.max(p.minimum, Math.ceil(daily * 10)) : p.minimum;
            const suggested = Math.max(0, target - p.available - incoming);
            const daysLeft = daily > 0 ? Math.round(p.available / daily * 10) / 10 : null;
            let used = 0;
            const risks = batches.filter((b) => b.product_id === p.id && b.branch_id === p.branch_id && b.expiry > today).map((b) => {
              const remainingDays = Math.max(0, Math.floor((Date.parse(b.expiry) - Date.parse(today)) / 864e5));
              const expected = daily === null ? null : Math.max(0, Math.floor(daily * remainingDays) - used);
              const allocated = expected === null ? 0 : Math.min(b.quantity, expected);
              used += allocated;
              return { lot: b.lot, expiry: b.expiry, quantity: b.quantity, days: remainingDays, atRisk: expected === null ? null : b.quantity - allocated };
            }).filter((b) => b.days <= 90 && (b.atRisk === null || b.atRisk > 0));
            const confidence = !enough ? "low" : days >= 21 && history.length >= 10 ? "high" : "medium";
            return { id: p.id, branch_id: p.branch_id, name: p.name, branch_name: p.branch_name, available: p.available, incoming, confidence, saleDays: history.length, pending: pending.some((x) => x.product_id === p.id && x.branch_id === p.branch_id), days, units, daily: daily === null ? null : Math.round(daily * 100) / 100, daysLeft, suggested, risks };
          });
          const branches = all("SELECT * FROM branches ORDER BY id").filter((b) => !branch || b.id === Number(branch)).map((b) => {
            const recent = sales.filter((s) => s.branch_id === b.id && s.date >= day(-6));
            const prior = sales.filter((s) => s.branch_id === b.id && s.date >= day(-13) && s.date < day(-6));
            const sum = (a, k) => a.reduce((n, s) => n + Number(s[k] || 0), 0);
            const contributions = rows.filter((p) => p.branch_id === b.id).map((p) => ({ name: p.name, delta: sum(recent.filter((s) => s.product_id === p.id), "revenue") - sum(prior.filter((s) => s.product_id === p.id), "revenue") })).sort((a, b2) => Math.abs(b2.delta) - Math.abs(a.delta)).slice(0, 3);
            return { id: b.id, name: b.name, revenue: sum(recent, "revenue"), previousRevenue: sum(prior, "revenue"), knownProfit: sum(recent, "profit"), costed: sum(recent, "costed"), sales: sum(recent, "transactions"), contributions };
          });
          const reports = all("SELECT r.*,b.name branch_name,p.name product_name FROM shortage_reports r JOIN branches b ON b.id=r.branch_id LEFT JOIN products p ON p.id=r.product_id" + (branch ? " WHERE r.branch_id=?" : "") + " ORDER BY r.id DESC LIMIT 100", ...branch ? [Number(branch)] : []);
          return { forecasts, branches, reports, asOf: today };
        }
        function answer(question, branch) {
          const q = String(question || "").toLowerCase();
          const forecast = /توقع.*(نواقص|طلب|مخزون)|تنبؤ.*(نواقص|طلب)|forecast|demand prediction/.test(q);
          const risk = /ركود|توقع.*صلاحية|expiry risk|slow moving/.test(q);
          const profit = /أرباح|ارباح|هامش|gross profit|margin/.test(q);
          const compare = /مقارن.*فروع|قارن.*فروع|branch comparison|compare branches/.test(q);
          if (!forecast && !risk && !profit && !compare) return null;
          const en = !/[\u0600-\u06ff]/.test(q), data = calculate(branch), agent = en ? "Planning agent" : "\u0648\u0643\u064A\u0644 \u0627\u0644\u062A\u062D\u0644\u064A\u0644 \u0648\u0627\u0644\u062A\u062E\u0637\u064A\u0637";
          const fmt = (n) => Number(n || 0).toLocaleString(en ? "en-GB" : "ar-EG", { maximumFractionDigits: 2 });
          if (forecast) {
            const rows = data.forecasts.filter((p) => p.suggested > 0).sort((a, b) => b.suggested - a.suggested).slice(0, 8);
            return { agent, reply: rows.map((p) => p.name + " \xB7 " + p.branch_name + " \xB7 " + (en ? "Suggested: " : "\u0645\u0642\u062A\u0631\u062D: ") + fmt(p.suggested) + " \xB7 " + (p.daily === null ? en ? "minimum-based" : "\u062D\u0633\u0628 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649" : (en ? "daily average " : "\u0645\u062A\u0648\u0633\u0637 \u064A\u0648\u0645\u064A ") + fmt(p.daily))).join("\n") || (en ? "No current purchase needs found." : "\u0644\u0627 \u062A\u0648\u062C\u062F \u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A \u0634\u0631\u0627\u0621 \u0638\u0627\u0647\u0631\u0629 \u062D\u0627\u0644\u064A\u064B\u0627.") };
          }
          if (risk) {
            const rows = data.forecasts.flatMap((p) => p.risks.map((r) => ({ ...r, name: p.name, branch: p.branch_name }))).slice(0, 8);
            return { agent, reply: rows.map((r) => r.name + " \xB7 " + r.branch + " \xB7 " + r.expiry + " \xB7 " + (r.atRisk === null ? en ? "insufficient history" : "\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0643\u0627\u0641\u064A\u0629" : fmt(r.atRisk) + (en ? " units at risk" : " \u0648\u062D\u062F\u0629 \u0645\u0639\u0631\u0636\u0629 \u0644\u0644\u0631\u0643\u0648\u062F"))).join("\n") || (en ? "No at-risk batches found in the next 90 days." : "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0634\u063A\u064A\u0644\u0627\u062A \u0645\u0639\u0631\u0636\u0629 \u0644\u0644\u0631\u0643\u0648\u062F \u062E\u0644\u0627\u0644 \u0669\u0660 \u064A\u0648\u0645\u064B\u0627 \u0648\u0641\u0642 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A.") };
          }
          return { agent, reply: data.branches.map((b) => b.name + " \xB7 " + (profit ? (en ? "Estimated gross margin on costed lines " : "\u0647\u0627\u0645\u0634 \u0625\u062C\u0645\u0627\u0644\u064A \u062A\u0642\u062F\u064A\u0631\u064A \u0644\u0644\u0628\u0646\u0648\u062F \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u0627\u0644\u062A\u0643\u0644\u0641\u0629 ") + fmt(b.knownProfit) + " EGP \xB7 " + fmt(b.costed) + " / " + fmt(b.sales) : (en ? "7-day revenue " : "\u0645\u0628\u064A\u0639\u0627\u062A \u0667 \u0623\u064A\u0627\u0645 ") + fmt(b.revenue) + " EGP \xB7 " + (en ? "change " : "\u0627\u0644\u062A\u063A\u064A\u0631 ") + fmt(b.revenue - b.previousRevenue) + " EGP")).join("\n") };
        }
        return { calculate, answer, addReport, resolveReport, propose, draftFromText, draftOrders };
      }
      module.exports = { createInsights };
    }
  });

  // src/seed.cjs
  var require_seed = __commonJS({
    "src/seed.cjs"(exports, module) {
      function seedDemoData(db, ops) {
        const one = (sql, ...args) => db.prepare(sql).get(...args);
        const run = (sql, ...args) => db.prepare(sql).run(...args);
        const day = (offset) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);
        const iso = (offset, hour = 12) => {
          const d = new Date(Date.now() + offset * 864e5);
          d.setUTCHours(hour, (offset * 7 + 60) % 60, 0, 0);
          return d.toISOString();
        };
        const needV2 = !one("SELECT value FROM app_meta WHERE key='demo_seed_v2'");
        const needV3 = !one("SELECT value FROM app_meta WHERE key='demo_seed_v3'");
        if (!needV2 && !needV3) return;
        db.exec("BEGIN IMMEDIATE");
        try {
          const existingSales = one("SELECT count(*) n FROM sales").n;
          const existingSuppliers = one("SELECT count(*) n FROM suppliers").n;
          if (needV2 && existingSales === 0 && existingSuppliers === 0) {
            const baseMeta = [
              ["P001", "pain", 11.5, "6221000000011"],
              ["P002", "vitamins", 42, "6221000000028"],
              ["P003", "supplies", 14, "6221000000035"],
              ["P004", "vitamins", 58, "6221000000042"],
              ["P005", "supplies", 6.5, "6221000000059"],
              ["P006", "supplies", 9, "6221000000066"]
            ];
            for (const [sku, cat, cost, bc] of baseMeta) {
              run("UPDATE products SET category=?, unit_cost=?, barcode=? WHERE sku=?", cat, cost, bc, sku);
            }
            run("INSERT OR IGNORE INTO branches(id,name) VALUES(3,?)", "\u0641\u0631\u0639 \u0627\u0644\u0645\u0639\u0627\u062F\u064A");
            const extras = [
              ["\u0623\u0645\u0648\u0643\u0633\u064A\u0633\u064A\u0644\u064A\u0646 500", "Amoxicillin 500", "antibiotics", "P007", "6221000000073", 48, 30, 12, 240],
              ["\u0623\u0648\u0645\u064A\u0628\u0631\u0627\u0632\u0648\u0644 20", "Omeprazole 20", "digestive", "P008", "6221000000080", 74, 48, 15, 290],
              ["\u0633\u064A\u062A\u0631\u064A\u0632\u064A\u0646 10", "Cetirizine 10", "respiratory", "P009", "6221000000097", 32, 18, 10, 195],
              ["\u0623\u0628\u064A\u0645\u0648\u0644 500", "Abimol 500", "pain", "P010", "6221000000103", 16, 10, 12, 210],
              ["\u0628\u0646\u0627\u062F\u0648\u0644 \u0625\u0643\u0633\u062A\u0631\u0627", "Panadol Extra", "pain", "P011", "6221000000110", 38, 25, 18, 310],
              ["\u0623\u0646\u0633\u0648\u0644\u064A\u0646 \u062C\u0644\u0627\u0631\u062C\u064A\u0646", "Insulin Glargine", "chronic", "P012", "6221000000127", 320, 260, 8, 52],
              ["\u0648\u0627\u0642\u064A \u0634\u0645\u0633 SPF50", "Sunscreen SPF50", "skincare", "P013", "6221000000134", 285, 195, 6, 365],
              ["\u0643\u0631\u064A\u0645 \u0645\u0631\u0637\u0628 \u0637\u0628\u064A", "Medical Moisturizer", "skincare", "P014", "6221000000141", 145, 92, 8, 28],
              ["\u0628\u062E\u0627\u062E \u0623\u0646\u0641 \u0645\u0644\u062D\u064A", "Nasal Saline Spray", "respiratory", "P015", "6221000000158", 55, 34, 10, 140],
              ["\u0623\u0645\u0644\u0648\u062F\u064A\u0628\u064A\u0646 5", "Amlodipine 5", "chronic", "P016", "6221000000165", 62, 41, 12, 260]
            ];
            for (const [ar, en, cat, sku, bc, price, cost, min, days] of extras) {
              const exp = day(days);
              run(
                "INSERT OR IGNORE INTO products(name,name_en,category,sku,barcode,quantity,minimum,expiry,price,unit_cost) VALUES(?,?,?,?,?,?,?,?,?,?)",
                ar,
                en,
                cat,
                sku,
                bc,
                25,
                min,
                exp,
                price,
                cost
              );
            }
            const allProds = db.prepare("SELECT * FROM products ORDER BY id").all();
            const stockMap = [
              // [branch1, branch2, branch3]
              [42, 60, 35],
              // P001 Paracetamol 500
              [6, 38, 19],
              // P002 Vitamin C (low in B1, surplus in B2 -> transfer!)
              [9, 44, 22],
              // P003 Saline
              [28, 14, 7],
              // P004 Vitamin D (near expiry in B1)
              [65, 50, 48],
              // P005 Gauze
              [4, 8, 5],
              // P006 Tape (purchase needed)
              [26, 34, 18],
              // P007 Amoxicillin
              [31, 12, 24],
              // P008 Omeprazole
              [22, 28, 14],
              // P009 Cetirizine
              [35, 18, 20],
              // P010 Abimol 500 (verified alternative to P001!)
              [44, 29, 32],
              // P011 Panadol Extra
              [5, 12, 9],
              // P012 Insulin (low in B1, near expiry)
              [14, 9, 16],
              // P013 Sunscreen
              [11, 7, 15],
              // P014 Moisturizer (near expiry 28d)
              [19, 25, 13],
              // P015 Nasal Spray
              [24, 18, 28]
              // P016 Amlodipine
            ];
            allProds.forEach((p, idx) => {
              const qtys = stockMap[idx] || [18, 14, 12];
              for (let b = 1; b <= 3; b++) {
                const exists = one("SELECT 1 FROM branch_stock WHERE branch_id=? AND product_id=?", b, p.id);
                if (!exists) {
                  run(
                    "INSERT INTO branch_stock(branch_id,product_id,quantity,minimum,expiry) VALUES(?,?,?,?,?)",
                    b,
                    p.id,
                    qtys[b - 1],
                    p.minimum,
                    p.expiry
                  );
                  run(
                    "INSERT OR IGNORE INTO batches(branch_id,product_id,lot,expiry,quantity) VALUES(?,?,?,?,?)",
                    b,
                    p.id,
                    "LOT-" + p.sku + "-B" + b + "A",
                    p.expiry,
                    qtys[b - 1]
                  );
                }
              }
            });
            const p004 = one("SELECT * FROM products WHERE sku='P004'");
            if (p004) {
              run("UPDATE batches SET quantity=18, expiry=? WHERE branch_id=1 AND product_id=?", day(210), p004.id);
              run("INSERT OR IGNORE INTO batches(branch_id,product_id,lot,expiry,quantity) VALUES(1,?,'LOT-VITD-EXP1',?,10)", p004.id, day(22));
              run("UPDATE branch_stock SET quantity=28, expiry=? WHERE branch_id=1 AND product_id=?", day(22), p004.id);
            }
            const p001 = one("SELECT * FROM products WHERE sku='P001'");
            const p010 = one("SELECT * FROM products WHERE sku='P010'");
            if (p001 && p010) {
              const today = day(0);
              for (const pid of [p001.id, p010.id]) {
                run(
                  "INSERT OR REPLACE INTO medication_details(product_id,ingredient,strength,form,route,release_type,verified,source,reviewed_on) VALUES(?,?,?,?,?,?,1,?,?)",
                  pid,
                  "Paracetamol",
                  "500 mg",
                  "tablet",
                  "oral",
                  "immediate",
                  "EDA Approved Leaflet",
                  today
                );
              }
            }
            const p007 = one("SELECT * FROM products WHERE sku='P007'");
            if (p007) {
              run(
                "INSERT OR REPLACE INTO medication_details(product_id,ingredient,strength,form,route,release_type,verified,source,reviewed_on) VALUES(?,?,?,?,?,?,1,?,?)",
                p007.id,
                "Amoxicillin",
                "500 mg",
                "capsule",
                "oral",
                "immediate",
                "EDA Approved Leaflet",
                day(0)
              );
            }
            run("INSERT INTO suppliers(name,contact) VALUES(?,?)", "\u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u0631\u064A\u0629 \u0644\u062A\u062C\u0627\u0631\u0629 \u0627\u0644\u0623\u062F\u0648\u064A\u0629", "02-23914000 \xB7 orders@egyptdrug.example");
            run("INSERT INTO suppliers(name,contact) VALUES(?,?)", "\u0627\u0628\u0646 \u0633\u064A\u0646\u0627 \u0641\u0627\u0631\u0645\u0627", "16017 \xB7 supply@ibnsina.example");
            run("INSERT INTO suppliers(name,contact) VALUES(?,?)", "\u0627\u0644\u0645\u062A\u062D\u062F\u0629 \u0644\u0644\u0635\u064A\u0627\u062F\u0644\u0629", "02-22690100 \xB7 b2b@ucp.example");
            const s1 = one("SELECT id FROM suppliers WHERE name=?", "\u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0635\u0631\u064A\u0629 \u0644\u062A\u062C\u0627\u0631\u0629 \u0627\u0644\u0623\u062F\u0648\u064A\u0629").id;
            const s2 = one("SELECT id FROM suppliers WHERE name=?", "\u0627\u0628\u0646 \u0633\u064A\u0646\u0627 \u0641\u0627\u0631\u0645\u0627").id;
            const s3 = one("SELECT id FROM suppliers WHERE name=?", "\u0627\u0644\u0645\u062A\u062D\u062F\u0629 \u0644\u0644\u0635\u064A\u0627\u062F\u0644\u0629").id;
            const inv1 = Number(run(
              "INSERT INTO invoices(supplier_id,branch_id,reference,amount,due,created) VALUES(?,?,?,?,?,?)",
              s1,
              1,
              "INV-2026-1041",
              14500,
              day(-5),
              iso(-25)
            ).lastInsertRowid);
            const inv2 = Number(run(
              "INSERT INTO invoices(supplier_id,branch_id,reference,amount,due,created) VALUES(?,?,?,?,?,?)",
              s2,
              2,
              "INV-2026-1088",
              22800,
              day(12),
              iso(-12)
            ).lastInsertRowid);
            const inv3 = Number(run(
              "INSERT INTO invoices(supplier_id,branch_id,reference,amount,due,created) VALUES(?,?,?,?,?,?)",
              s3,
              3,
              "INV-2026-1102",
              8400,
              day(25),
              iso(-6)
            ).lastInsertRowid);
            run("INSERT INTO settlements(invoice_id,amount,created) VALUES(?,?,?)", inv1, 6e3, iso(-10));
            run("INSERT INTO settlements(invoice_id,amount,created) VALUES(?,?,?)", inv3, 8400, iso(-2));
            run("INSERT INTO settlements(invoice_id,amount,created) VALUES(?,?,?)", inv2, 1e4, iso(-3));
            const topSkus = ["P001", "P002", "P004", "P007", "P008", "P010", "P011", "P013", "P015", "P016", "P003", "P005"];
            const prodBySku = Object.fromEntries(allProds.map((p) => [p.sku, p]));
            for (let dOffset = 13; dOffset >= 0; dOffset--) {
              const receiptsPerDay = dOffset === 0 ? 3 : 2 + dOffset % 3;
              for (let r = 0; r < receiptsPerDay; r++) {
                const branchId = (dOffset + r) % 3 + 1;
                const method = (dOffset + r) % 3 === 0 ? "visa" : "cash";
                const created = iso(-dOffset, 10 + r * 3);
                const pickCount = 1 + (dOffset + r) % 2;
                const lines = [];
                for (let k = 0; k < pickCount; k++) {
                  const sku = topSkus[(dOffset * 3 + r * 2 + k * 5) % topSkus.length];
                  const p = prodBySku[sku];
                  if (!p) continue;
                  const qty = 1 + (dOffset + k + r) % 3;
                  lines.push({ p, qty, total: Math.round(p.price * 100) * qty / 100 });
                }
                if (!lines.length) continue;
                const total = Math.round(lines.reduce((s, l) => s + l.total * 100, 0)) / 100;
                const receiptId = Number(run(
                  "INSERT INTO receipts(branch_id,method,subtotal,discount,total,tendered,change_amount,created) VALUES(?,?,?,0,?,?,0,?)",
                  branchId,
                  method,
                  total,
                  total,
                  total,
                  created
                ).lastInsertRowid);
                for (const l of lines) {
                  run(
                    "INSERT INTO sales(product_id,branch_id,quantity,total,created,method,receipt_id,unit_cost) VALUES(?,?,?,?,?,?,?,?)",
                    l.p.id,
                    branchId,
                    l.qty,
                    l.total,
                    created,
                    method,
                    receiptId,
                    l.p.unit_cost
                  );
                }
              }
            }
            if (prodBySku.P006) run("INSERT INTO orders(product_id,quantity,created,branch_id,status) VALUES(?,?,?,1,'approved')", prodBySku.P006.id, 15, iso(-2));
            if (prodBySku.P012) run("INSERT INTO orders(product_id,quantity,created,branch_id,status) VALUES(?,?,?,1,'approved')", prodBySku.P012.id, 8, iso(-1));
            if (prodBySku.P012) run(
              "INSERT INTO shortage_reports(branch_id,product_id,note,created,status) VALUES(1,?,?,?,'open')",
              prodBySku.P012.id,
              "\u0637\u0644\u0628 \u0645\u0631\u062A\u0641\u0639 \u0645\u0646 \u0645\u0631\u0636\u0649 \u0627\u0644\u0633\u0643\u0631\u064A \u062E\u0644\u0627\u0644 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0627\u0644\u062D\u0627\u0644\u064A",
              iso(-1)
            );
            run(
              "INSERT INTO shortage_reports(branch_id,product_id,note,created,status) VALUES(2,NULL,?,?,'open')",
              "\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0645\u064A\u0644 \u0639\u0646 \u0634\u0631\u064A\u0637 \u0642\u064A\u0627\u0633 \u0633\u0643\u0631 \u063A\u064A\u0631 \u0645\u0633\u062C\u0644 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0641\u0631\u0639",
              iso(-3)
            );
            run(
              "INSERT OR IGNORE INTO customers(name,phone,allergies,chronic_notes,points,visits,total_spent,created) VALUES(?,?,?,?,?,?,?,?)",
              "\u0623\u062D\u0645\u062F \u0645\u062D\u0645\u0648\u062F",
              "01001234567",
              "\u062D\u0633\u0627\u0633\u064A\u0629 \u0628\u0646\u0633\u0644\u064A\u0646 (Penicillin)",
              "\u0645\u062A\u0627\u0628\u0639\u0629 \u0636\u063A\u0637 \u0627\u0644\u062F\u0645",
              240,
              12,
              2480,
              iso(-60)
            );
            run(
              "INSERT OR IGNORE INTO customers(name,phone,allergies,chronic_notes,points,visits,total_spent,created) VALUES(?,?,?,?,?,?,?,?)",
              "\u0633\u0627\u0631\u0629 \u062E\u0627\u0644\u062F",
              "01119876543",
              null,
              "\u0641\u064A\u062A\u0627\u0645\u064A\u0646\u0627\u062A \u0648\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0628\u0634\u0631\u0629",
              165,
              8,
              1650,
              iso(-45)
            );
            run(
              "INSERT OR IGNORE INTO customers(name,phone,allergies,chronic_notes,points,visits,total_spent,created) VALUES(?,?,?,?,?,?,?,?)",
              "\u0645\u062D\u0645\u062F \u0633\u0645\u064A\u0631",
              "01225554443",
              "\u062D\u0633\u0627\u0633\u064A\u0629 NSAIDs / \u0645\u0633\u0643\u0646\u0627\u062A",
              "\u0645\u0631\u064A\u0636 \u0633\u0643\u0631\u064A \u2014 \u0623\u0646\u0633\u0648\u0644\u064A\u0646 \u0634\u0647\u0631\u064A",
              310,
              15,
              3120,
              iso(-90)
            );
            run(
              "INSERT INTO shifts(branch_id,cashier,opened_at,closed_at,opening_cash,cash_sales,visa_sales,returns_total,discounts_total,expected_cash,counted_cash,variance,status,note) VALUES(1,'\u062F. \u0639\u0645\u0631 \u062D\u0633\u0646',?,?,1000,1840,920,0,45,2840,2840,0,'closed','\u0625\u063A\u0644\u0627\u0642 \u0645\u0637\u0627\u0628\u0642 \u0628\u062F\u0648\u0646 \u0641\u0631\u0648\u0642\u0627\u062A')",
              iso(-1, 8),
              iso(-1, 16)
            );
            run(
              "INSERT INTO shifts(branch_id,cashier,opened_at,opening_cash,cash_sales,visa_sales,returns_total,discounts_total,status,note) VALUES(1,'\u062F. \u0645\u0631\u064A\u0645 \u0639\u0644\u064A',?,1000,480,260,0,0,'open','\u0627\u0644\u0648\u0631\u062F\u064A\u0629 \u0627\u0644\u0635\u0628\u0627\u062D\u064A\u0629')",
              iso(0, 9)
            );
          }
          if (needV2) run("INSERT OR REPLACE INTO app_meta(key,value) VALUES('demo_seed_v2',?)", (/* @__PURE__ */ new Date()).toISOString());
          if (needV3) {
            if (one("SELECT count(*) n FROM customers").n === 0) {
              run(
                "INSERT OR IGNORE INTO customers(name,phone,allergies,chronic_notes,points,visits,total_spent,created) VALUES(?,?,?,?,?,?,?,?)",
                "\u0623\u062D\u0645\u062F \u0645\u062D\u0645\u0648\u062F",
                "01001234567",
                "\u062D\u0633\u0627\u0633\u064A\u0629 \u0628\u0646\u0633\u0644\u064A\u0646 (Penicillin)",
                "\u0645\u062A\u0627\u0628\u0639\u0629 \u0636\u063A\u0637 \u0627\u0644\u062F\u0645",
                240,
                12,
                2480,
                iso(-60)
              );
              run(
                "INSERT OR IGNORE INTO customers(name,phone,allergies,chronic_notes,points,visits,total_spent,created) VALUES(?,?,?,?,?,?,?,?)",
                "\u0633\u0627\u0631\u0629 \u062E\u0627\u0644\u062F",
                "01119876543",
                null,
                "\u0641\u064A\u062A\u0627\u0645\u064A\u0646\u0627\u062A \u0648\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0628\u0634\u0631\u0629",
                165,
                8,
                1650,
                iso(-45)
              );
              run(
                "INSERT OR IGNORE INTO customers(name,phone,allergies,chronic_notes,points,visits,total_spent,created) VALUES(?,?,?,?,?,?,?,?)",
                "\u0645\u062D\u0645\u062F \u0633\u0645\u064A\u0631",
                "01225554443",
                "\u062D\u0633\u0627\u0633\u064A\u0629 NSAIDs / \u0645\u0633\u0643\u0646\u0627\u062A",
                "\u0645\u0631\u064A\u0636 \u0633\u0643\u0631\u064A \u2014 \u0623\u0646\u0633\u0648\u0644\u064A\u0646 \u0634\u0647\u0631\u064A",
                310,
                15,
                3120,
                iso(-90)
              );
            }
            if (one("SELECT count(*) n FROM shifts").n === 0) {
              run(
                "INSERT INTO shifts(branch_id,cashier,opened_at,closed_at,opening_cash,cash_sales,visa_sales,returns_total,discounts_total,expected_cash,counted_cash,variance,status,note) VALUES(1,'\u062F. \u0639\u0645\u0631 \u062D\u0633\u0646',?,?,1000,1840,920,0,45,2840,2840,0,'closed','\u0625\u063A\u0644\u0627\u0642 \u0645\u0637\u0627\u0628\u0642 \u0628\u062F\u0648\u0646 \u0641\u0631\u0648\u0642\u0627\u062A')",
                iso(-1, 8),
                iso(-1, 16)
              );
              run(
                "INSERT INTO shifts(branch_id,cashier,opened_at,opening_cash,cash_sales,visa_sales,returns_total,discounts_total,status,note) VALUES(1,'\u062F. \u0645\u0631\u064A\u0645 \u0639\u0644\u064A',?,1000,480,260,0,0,'open','\u0627\u0644\u0648\u0631\u062F\u064A\u0629 \u0627\u0644\u0635\u0628\u0627\u062D\u064A\u0629')",
                iso(0, 9)
              );
            }
            run("INSERT OR REPLACE INTO app_meta(key,value) VALUES('demo_seed_v3',?)", (/* @__PURE__ */ new Date()).toISOString());
          }
          db.exec("COMMIT");
        } catch (e) {
          db.exec("ROLLBACK");
          throw e;
        }
      }
      module.exports = { seedDemoData };
    }
  });

  // src/init.cjs
  var require_init = __commonJS({
    "src/init.cjs"(exports, module) {
      module.exports = function init(db) {
        const demo = true;
        db.exec(
          "CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY,name TEXT NOT NULL,sku TEXT UNIQUE NOT NULL,quantity INTEGER NOT NULL,minimum INTEGER NOT NULL,expiry TEXT NOT NULL,price REAL NOT NULL);CREATE TABLE IF NOT EXISTS reports(id INTEGER PRIMARY KEY,created TEXT NOT NULL,payload TEXT NOT NULL);CREATE TABLE IF NOT EXISTS movements(id INTEGER PRIMARY KEY,product_id INTEGER NOT NULL,kind TEXT NOT NULL,amount INTEGER NOT NULL,created TEXT NOT NULL);CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY,product_id INTEGER NOT NULL,quantity INTEGER NOT NULL,created TEXT NOT NULL);"
        );
        if (demo && !db.prepare("SELECT count(*) n FROM products").get().n && !db.prepare("SELECT name FROM sqlite_master WHERE name='app_meta'").get()) {
          const insert = db.prepare("INSERT INTO products(name,sku,quantity,minimum,expiry,price) VALUES(?,?,?,?,?,?)");
          for (const [n, s, q, m, d, p] of [
            ["\u0628\u0627\u0631\u0627\u0633\u064A\u062A\u0627\u0645\u0648\u0644 500", "P001", 42, 15, 180, 18],
            ["\u0641\u064A\u062A\u0627\u0645\u064A\u0646 \u0633\u064A", "P002", 6, 12, 220, 65],
            ["\u0645\u062D\u0644\u0648\u0644 \u0645\u0644\u062D\u064A", "P003", 9, 20, 80, 24],
            ["\u0641\u064A\u062A\u0627\u0645\u064A\u0646 \u062F", "P004", 28, 10, 35, 85],
            ["\u0634\u0627\u0634 \u0637\u0628\u064A", "P005", 65, 20, 400, 12],
            ["\u0644\u0627\u0635\u0642 \u0637\u0628\u064A", "P006", 4, 10, 300, 16]
          ]) insert.run(n, s, q, m, new Date(Date.now() + d * 864e5).toISOString().slice(0, 10), p);
        }
      };
    }
  });

  // src/agent-runtime.cjs
  var require_agent_runtime = __commonJS({
    "src/agent-runtime.cjs"(exports, module) {
      var agents = [
        { id: "inventory", name: "\u0648\u0643\u064A\u0644 \u0627\u0644\u0645\u062E\u0632\u0648\u0646", description: "\u064A\u0631\u0627\u062C\u0639 \u0627\u0644\u0623\u0631\u0635\u062F\u0629 \u0648\u062D\u062F\u0648\u062F \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0637\u0644\u0628", icon: "boxes", inspect: (s) => ({ count: s.report.low.length, unit: "\u0646\u0642\u0635" }) },
        { id: "expiry", name: "\u0648\u0643\u064A\u0644 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629", description: "\u064A\u0631\u0635\u062F \u0627\u0644\u062A\u0634\u063A\u064A\u0644\u0627\u062A \u0627\u0644\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621", icon: "clock", inspect: (s) => ({ count: s.report.expiry.length, unit: "\u062A\u0646\u0628\u064A\u0647" }) },
        { id: "supply", name: "\u0648\u0643\u064A\u0644 \u0627\u0644\u062A\u0648\u0631\u064A\u062F", description: "\u064A\u0642\u062A\u0631\u062D \u0627\u0644\u0634\u0631\u0627\u0621 \u0623\u0648 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0628\u064A\u0646 \u0627\u0644\u0623\u0641\u0631\u0639", icon: "truck", inspect: (s) => ({ count: s.proposals.filter((p) => p.status === "pending").length, unit: "\u0642\u0631\u0627\u0631" }) },
        { id: "reports", name: "\u0648\u0643\u064A\u0644 \u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631", description: "\u064A\u0644\u062E\u0635 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u0648\u0627\u0644\u0645\u062F\u0641\u0648\u0639\u0627\u062A", icon: "chart", inspect: (s) => ({ count: s.salesSummary.reduce((n, p) => n + p.transactions, 0), unit: "\u0641\u0627\u062A\u0648\u0631\u0629" }) }
      ];
      function inspect(state) {
        return agents.map(({ id, name, description, icon, inspect: inspect2 }) => ({ id, name, description, icon, ...inspect2(state) }));
      }
      function review(ops) {
        const report = ops.scan();
        return { report, agents: inspect(ops.state()) };
      }
      module.exports = { inspect, review };
    }
  });

  // src/ai-orchestrator.cjs
  var require_ai_orchestrator = __commonJS({
    "src/ai-orchestrator.cjs"(exports, module) {
      var norm = (s) => String(s || "").toLowerCase().replace(/[\u064b-\u065f\u0670]/g, "").replace(/[أإآ]/g, "\u0627").replace(/ى/g, "\u064A").replace(/ة/g, "\u0647").trim();
      var has = (s, words) => words.some((w) => s.includes(norm(w)));
      var digits = (s) => s.replace(/[٠-٩۰-۹]/g, (c) => String(c.charCodeAt(0) - (c >= "\u06F0" ? 1776 : 1632)));
      function commandLanguage(s) {
        const phrases = [
          ["review inventory", "\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u062E\u0632\u0648\u0646"],
          ["show shortages", "\u0627\u0639\u0631\u0636 \u0627\u0644\u0646\u0648\u0627\u0642\u0635"],
          ["show expiry", "\u0627\u0639\u0631\u0636 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629"],
          ["sales report", "\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A"],
          ["show sales", "\u0627\u0639\u0631\u0636 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A"],
          ["open point of sale", "\u0627\u0641\u062A\u062D \u0646\u0642\u0637\u0629 \u0627\u0644\u0628\u064A\u0639"],
          ["open inventory", "\u0627\u0641\u062A\u062D \u0627\u0644\u0645\u062E\u0632\u0648\u0646"],
          ["open branch network", "\u0627\u0641\u062A\u062D \u0634\u0628\u0643\u0629 \u0627\u0644\u0623\u0641\u0631\u0639"],
          ["open reports", "\u0627\u0641\u062A\u062D \u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631"],
          ["open decisions", "\u0627\u0641\u062A\u062D \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u0631\u0627\u0631\u0627\u062A"],
          ["open suppliers", "\u0627\u0641\u062A\u062D \u0627\u0644\u0645\u0648\u0631\u062F\u064A\u0646"],
          ["open supply orders", "\u0627\u0641\u062A\u062D \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u0631\u064A\u062F"],
          ["open planning", "\u0627\u0641\u062A\u062D \u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0634\u0631\u0627\u0621"],
          ["open shortage reports", "\u0627\u0641\u062A\u062D \u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0646\u0648\u0627\u0642\u0635"],
          ["open count history", "\u0627\u0641\u062A\u062D \u0633\u062C\u0644 \u0627\u0644\u062C\u0631\u062F"],
          ["open ai command center", "\u0627\u0641\u062A\u062D \u0645\u0631\u0643\u0632 \u0627\u0644\u0630\u0643\u0627\u0621"],
          ["record count", "\u0633\u062C\u0644 \u062C\u0631\u062F"],
          ["order supply", "\u0627\u0637\u0644\u0628 \u062A\u0648\u0631\u064A\u062F"],
          ["approve proposal", "\u0627\u0639\u062A\u0645\u062F \u0627\u0642\u062A\u0631\u0627\u062D"],
          ["reject proposal", "\u0627\u0631\u0641\u0636 \u0627\u0642\u062A\u0631\u0627\u062D"],
          ["add product", "\u0627\u0636\u0641 \u0635\u0646\u0641 \u062C\u062F\u064A\u062F"],
          ["add branch", "\u0627\u0636\u0641 \u0641\u0631\u0639 \u062C\u062F\u064A\u062F"],
          ["add supplier", "\u0627\u0636\u0641 \u0645\u0648\u0631\u062F \u062C\u062F\u064A\u062F"],
          ["main branch", "\u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u0631\u0626\u064A\u0633\u064A"],
          ["second demo branch", "\u0641\u0631\u0639 \u062A\u062C\u0631\u064A\u0628\u064A \u062B\u0627\u0646"]
        ];
        let text = String(s || "").toLowerCase();
        for (const [en, ar] of phrases) text = text.split(en).join(ar);
        return text;
      }
      function plan(input, state) {
        const text = digits(norm(commandLanguage(input))).slice(0, 500);
        if (!text) return { kind: "help", message: "\u0627\u0643\u062A\u0628 \u0637\u0644\u0628\u064B\u0627 \u0645\u062A\u0639\u0644\u0642\u064B\u0627 \u0628\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u064A\u062F\u0644\u064A\u0629." };
        if (has(text, ["\u0628\u0627\u064A\u062B\u0648\u0646", "\u0628\u0631\u0645\u062C\u0647", "\u0633\u064A\u0627\u0633\u0647", "\u0643\u0648\u0631\u0647 \u0627\u0644\u0642\u062F\u0645", "\u0648\u0635\u0641\u0647 \u0627\u0643\u0644", "bitcoin", "football", "python", "weather", "politics"]))
          return { kind: "help", blocked: true, message: "\u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628 \u062E\u0627\u0631\u062C \u0646\u0637\u0627\u0642 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u064A\u062F\u0644\u064A\u0629." };
        if (has(text, ["\u0627\u0641\u062A\u062D", "\u0627\u0636\u0641", "\u0633\u062C\u0644", "\u0627\u0646\u0634\u0626"])) {
          const forms = [
            ["product", ["\u0635\u0646\u0641 \u062C\u062F\u064A\u062F", "\u0627\u0636\u0627\u0641\u0647 \u0635\u0646\u0641", "\u062A\u0633\u062C\u064A\u0644 \u0635\u0646\u0641"]],
            ["branch", ["\u0641\u0631\u0639 \u062C\u062F\u064A\u062F", "\u0627\u0636\u0627\u0641\u0647 \u0641\u0631\u0639"]],
            ["supplier", ["\u0645\u0648\u0631\u062F \u062C\u062F\u064A\u062F", "\u0627\u0636\u0627\u0641\u0647 \u0645\u0648\u0631\u062F"]],
            ["invoice", ["\u0641\u0627\u062A\u0648\u0631\u0647 \u0645\u0648\u0631\u062F", "\u0641\u0627\u062A\u0648\u0631\u0647 \u062A\u0648\u0631\u064A\u062F"]]
          ];
          const form = forms.find(([, words]) => has(text, words));
          if (form) return { kind: "form", form: form[0], message: "\u0641\u062A\u062D \u0646\u0645\u0648\u0630\u062C " + { product: "\u0625\u0636\u0627\u0641\u0629 \u0635\u0646\u0641", branch: "\u0625\u0636\u0627\u0641\u0629 \u0641\u0631\u0639", supplier: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0648\u0631\u062F", invoice: "\u062A\u0633\u062C\u064A\u0644 \u0641\u0627\u062A\u0648\u0631\u0629 \u0645\u0648\u0631\u062F" }[form[0]] + " \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0648\u0627\u0644\u0625\u062F\u062E\u0627\u0644." };
        }
        const pages = [
          ["command", ["\u0645\u0631\u0643\u0632 \u0627\u0644\u0630\u0643\u0627\u0621"]],
          ["agentsPanel", ["\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0635\u064A\u062F\u0644\u064A\u0647"]],
          ["overview", ["\u0646\u0638\u0631\u0647 \u0639\u0627\u0645\u0647", "\u0644\u0648\u062D\u0647 \u0627\u0644\u0627\u062F\u0627\u0631\u0647"]],
          ["pos", ["\u0646\u0642\u0637\u0647 \u0627\u0644\u0628\u064A\u0639", "\u0643\u0627\u0634\u064A\u0631", "pos"]],
          ["sales", ["\u0633\u062C\u0644 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A", "\u0627\u0644\u0645\u0631\u062A\u062C\u0639\u0627\u062A"]],
          ["inventory", ["\u0627\u0644\u0645\u062E\u0632\u0648\u0646", "\u0627\u0644\u0627\u0635\u0646\u0627\u0641", "\u062C\u0631\u062F", "\u0631\u0635\u064A\u062F", "inventory"]],
          ["alerts", ["\u0627\u0644\u0646\u0648\u0627\u0642\u0635", "\u0646\u0627\u0642\u0635", "\u0646\u0648\u0627\u0642\u0635", "\u062A\u0646\u0628\u064A\u0647\u0627\u062A", "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0647", "\u0627\u0646\u062A\u0647\u0627\u0621", "expiry"]],
          ["decisions", ["\u0627\u0644\u0642\u0631\u0627\u0631\u0627\u062A", "\u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A", "\u0627\u0642\u062A\u0631\u0627\u062D", "\u062A\u062D\u0648\u064A\u0644"]],
          ["supplies", ["\u0627\u0644\u062A\u0648\u0631\u064A\u062F", "\u0637\u0644\u0628\u0627\u062A", "\u0627\u0644\u0645\u0634\u062A\u0631\u064A\u0627\u062A"]],
          ["reports", ["\u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631", "\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A", "\u062A\u0642\u0631\u064A\u0631", "\u0627\u0631\u0628\u0627\u062D"]],
          ["network", ["\u0627\u0644\u0641\u0631\u0648\u0639", "\u0627\u0644\u0627\u0641\u0631\u0639"]],
          ["suppliers", ["\u0627\u0644\u0645\u0648\u0631\u062F\u064A\u0646", "\u0627\u0644\u0645\u0648\u0631\u062F\u0648\u0646", "\u0627\u0644\u0641\u0648\u0627\u062A\u064A\u0631"]],
          ["planning", ["\u062A\u062E\u0637\u064A\u0637", "\u0627\u0644\u062A\u062E\u0637\u064A\u0637", "\u062A\u0648\u0642\u0639 \u0627\u0644\u0646\u0648\u0627\u0642\u0635", "\u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0634\u0631\u0627\u0621"]],
          ["shortageReports", ["\u0628\u0644\u0627\u063A\u0627\u062A", "\u0628\u0644\u0627\u063A \u0646\u0642\u0635", "\u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0646\u0648\u0627\u0642\u0635"]],
          ["history", ["\u0633\u062C\u0644 \u0627\u0644\u062C\u0631\u062F", "\u0627\u0644\u062D\u0631\u0643\u0627\u062A"]]
        ];
        const matched = state.products.filter((p) => has(text, [p.sku, p.barcode || p.sku, p.name, p.name_ar, p.name_en].filter(Boolean)));
        const branchMatches = state.branches.filter((b) => has(text, [b.name]));
        const inScope = (p) => !branchMatches.length || branchMatches.some((b) => b.id === p.branch_id);
        const products = matched.filter((p) => !branchMatches.length || branchMatches.some((b) => b.id === p.branch_id));
        const product = products.length === 1 ? products[0] : null;
        const qtyMatch = text.match(/(?:كميه|عدد|عددها|الى|الي|بكميه|quantity)\s*(\d+)/);
        const quantity = qtyMatch ? Number(qtyMatch[1]) : null;
        const workflowMatch = text.match(/(?:استلم طلب|استلام طلب|ارجع بيع|ارجاع بيع|تسويه فاتوره)\s*(\d+)/);
        if (workflowMatch) {
          const id = Number(workflowMatch[1]);
          if (has(text, ["\u0627\u0633\u062A\u0644\u0645 \u0637\u0644\u0628", "\u0627\u0633\u062A\u0644\u0627\u0645 \u0637\u0644\u0628"])) {
            const o = (state.orders || []).find((x) => x.id === id && ["approved", "recorded"].includes(x.status));
            if (o) return { kind: "workflow", form: "receive", id, message: "\u0641\u062A\u062D \u0627\u0633\u062A\u0644\u0627\u0645 \u0637\u0644\u0628 " + o.name + " \xB7 " + o.branch_name + " \xB7 " + o.quantity + " \u0648\u062D\u062F\u0629" };
          } else if (has(text, ["\u0627\u0631\u062C\u0639 \u0628\u064A\u0639", "\u0627\u0631\u062C\u0627\u0639 \u0628\u064A\u0639"])) {
            const s = (state.sales || []).find((x) => x.id === id && !x.returned);
            if (s) return { kind: "workflow", form: "return", id, message: "\u0645\u0631\u0627\u062C\u0639\u0629 \u0625\u0631\u062C\u0627\u0639 \u0628\u064A\u0639 " + s.name + " \xB7 " + s.branch_name + " \xB7 " + s.quantity + " \u0648\u062D\u062F\u0629" };
          } else {
            const i = (state.invoices || []).find((x) => x.id === id && x.amount > x.paid);
            if (i) return { kind: "workflow", form: "settle", id, message: "\u0641\u062A\u062D \u062A\u0633\u062C\u064A\u0644 \u062A\u0633\u0648\u064A\u0629 \u0641\u0627\u062A\u0648\u0631\u0629 " + i.reference + " \xB7 " + i.supplier_name };
          }
          return { kind: "help", message: "\u0627\u0644\u0631\u0642\u0645 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0641\u064A \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629. \u0631\u0627\u062C\u0639 \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0645\u062E\u062A\u0635." };
        }
        if (has(text, ["\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u062E\u0632\u0648\u0646", "\u0627\u0641\u062D\u0635 \u0627\u0644\u0645\u062E\u0632\u0648\u0646", "\u0627\u0639\u0645\u0644 \u0645\u0631\u0627\u062C\u0639\u0647", "\u0645\u0631\u0627\u062C\u0639\u0647 \u0627\u0644\u0645\u062E\u0632\u0648\u0646", "\u0634\u063A\u0644 \u0627\u0644\u0648\u0643\u0644\u0627\u0621", "\u0634\u063A\u0644 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0647"]))
          return { kind: "review", message: "\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0623\u0631\u0635\u062F\u0629 \u0648\u0625\u0646\u0634\u0627\u0621 \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0627\u0644\u062A\u0648\u0631\u064A\u062F \u0627\u0644\u0644\u0627\u0632\u0645\u0629 \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u062E\u0632\u0648\u0646." };
        if (has(text, ["\u0627\u0639\u062A\u0645\u062F", "\u0648\u0627\u0641\u0642", "\u0627\u0631\u0641\u0636"]) && has(text, ["\u0627\u0642\u062A\u0631\u0627\u062D", "\u0642\u0631\u0627\u0631"])) {
          const idMatch = text.match(/(?:اقتراح|قرار)\s*(\d+)/);
          const pending = (state.proposals || []).filter((p2) => p2.status === "pending" && (idMatch ? p2.id === Number(idMatch[1]) : product && p2.product_id === product.id && p2.branch_id === product.branch_id));
          if (pending.length !== 1) return { kind: "navigate", page: "decisions", message: "\u062D\u062F\u062F \u0631\u0642\u0645 \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D \u0645\u0646 \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u0631\u0627\u0631\u0627\u062A \u0644\u0627\u0639\u062A\u0645\u0627\u062F\u0647 \u0623\u0648 \u0631\u0641\u0636\u0647." };
          const p = pending[0], decision = has(text, ["\u0627\u0631\u0641\u0636"]) ? "reject" : "approve";
          return { kind: "decision", id: p.id, decision, message: (decision === "approve" ? "\u0627\u0639\u062A\u0645\u0627\u062F" : "\u0631\u0641\u0636") + " \u0627\u0642\u062A\u0631\u0627\u062D " + p.name + " \xB7 " + p.branch_name + " \xB7 " + p.quantity + " \u0648\u062D\u062F\u0629 \xB7 " + (p.kind === "transfer" ? "\u062A\u062D\u0648\u064A\u0644" : "\u0634\u0631\u0627\u0621") };
        }
        if (has(text, ["\u0627\u0637\u0644\u0628", "\u0627\u0646\u0634\u0626 \u0637\u0644\u0628", "\u0633\u062C\u0644 \u0637\u0644\u0628", "\u0637\u0644\u0628 \u062A\u0648\u0631\u064A\u062F"])) {
          if (!product || !Number.isSafeInteger(quantity) || quantity < 1) return { kind: "help", message: "\u062D\u062F\u062F \u0635\u0646\u0641\u064B\u0627 \u0648\u0641\u0631\u0639\u064B\u0627 \u0648\u0643\u0645\u064A\u0629\u060C \u0645\u062B\u0644 \u0627\u0637\u0644\u0628 \u062A\u0648\u0631\u064A\u062F P002 \u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u0631\u0626\u064A\u0633\u064A \u0643\u0645\u064A\u0629 5." };
          return { kind: "order", id: product.id, branch_id: product.branch_id, quantity, message: "\u0625\u0646\u0634\u0627\u0621 \u0637\u0644\u0628 \u062A\u0648\u0631\u064A\u062F " + product.name + " \xB7 " + product.branch_name + " \xB7 " + quantity + " \u0648\u062D\u062F\u0629" };
        }
        if (has(text, ["\u0633\u062C\u0644 \u062C\u0631\u062F", "\u062D\u062F\u062B \u0631\u0635\u064A\u062F", "\u0639\u062F\u0644 \u0631\u0635\u064A\u062F", "\u0633\u062C\u0644 \u0631\u0635\u064A\u062F"])) {
          if (!product || quantity === null) return { kind: "help", message: "\u062D\u062F\u062F \u0627\u0644\u0635\u0646\u0641 \u0648\u0627\u0644\u0641\u0631\u0639 \u0648\u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0641\u0639\u0644\u064A\u060C \u0645\u062B\u0644 \u0633\u062C\u0644 \u062C\u0631\u062F P001 \u0627\u0644\u0641\u0631\u0639 \u0627\u0644\u0631\u0626\u064A\u0633\u064A \u0643\u0645\u064A\u0629 20." };
          return { kind: "count", id: product.id, branch_id: product.branch_id, quantity, message: "\u062A\u0633\u062C\u064A\u0644 \u0631\u0635\u064A\u062F " + product.name + " \u0641\u064A " + product.branch_name + " \u0628\u0639\u062F\u062F " + quantity + " \u0648\u062D\u062F\u0629" };
        }
        if (has(text, ["\u0627\u0641\u062A\u062D", "\u0627\u0646\u062A\u0642\u0644", "\u0627\u0630\u0647\u0628"])) {
          const target = pages.find(([, words]) => has(text, words));
          if (target) return { kind: "navigate", page: target[0], message: "\u0641\u062A\u062D \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0645\u0637\u0644\u0648\u0628." };
        }
        if (has(text, ["\u0646\u0648\u0627\u0642\u0635", "\u0646\u0627\u0642\u0635", "\u0627\u0644\u0646\u0642\u0635", "\u0627\u0639\u0627\u062F\u0647 \u0627\u0644\u0637\u0644\u0628"])) return { kind: "info", page: "alerts", message: (state.report.low || []).filter(inScope).map((p) => p.name + " \xB7 " + p.branch_name + " \xB7 \u0627\u0644\u0645\u062A\u0627\u062D " + p.available + " / \u0627\u0644\u062D\u062F " + p.minimum).join("\n") || "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u0648\u0627\u0642\u0635 \u0645\u0633\u062C\u0644\u0629." };
        if (has(text, ["\u0635\u0644\u0627\u062D\u064A\u0647", "\u0627\u0646\u062A\u0647\u0627\u0621", "expiry"])) return { kind: "info", page: "alerts", message: (state.report.expiry || []).filter(inScope).map((p) => p.name + " \xB7 " + p.branch_name + " \xB7 " + p.expiry).join("\n") || "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0635\u0644\u0627\u062D\u064A\u0629." };
        if (has(text, ["\u0645\u0628\u064A\u0639\u0627\u062A", "\u062A\u0642\u0631\u064A\u0631", "\u0643\u0627\u0634", "\u0641\u064A\u0632\u0627"])) return { kind: "info", page: "reports", message: (state.salesSummary || []).filter(inScope).map((s) => s.branch_name + " \xB7 " + s.revenue + " \u062C.\u0645").join("\n") || "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0628\u064A\u0639\u0627\u062A \u0645\u0633\u062C\u0644\u0629." };
        if (has(text, ["\u062C\u0631\u062F", "\u0645\u062E\u0632\u0648\u0646", "\u0631\u0635\u064A\u062F", "inventory"]) || product) {
          const rows = product ? [product] : state.products.filter(inScope);
          return { kind: "info", page: "inventory", message: rows.map((p) => p.name + " \xB7 " + p.branch_name + " \xB7 " + p.quantity + " \u0648\u062D\u062F\u0629").join("\n") || "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0635\u0646\u0627\u0641." };
        }
        return { kind: "help", message: "\u0623\u0642\u062F\u0631 \u0623\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u062E\u0632\u0648\u0646 \u0648\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629 \u0648\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A\u060C \u0648\u0623\u062C\u0647\u0632 \u0637\u0644\u0628 \u062A\u0648\u0631\u064A\u062F \u0623\u0648 \u062C\u0631\u062F \u0623\u0648 \u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0642\u062A\u0631\u0627\u062D. \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u062E\u0627\u0631\u062C \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0635\u064A\u062F\u0644\u064A\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629." };
      }
      function execute(p, ops) {
        if (p.kind === "review") {
          ops.scan();
          return;
        }
        if (p.kind === "order") {
          ops.order(p);
          return;
        }
        if (p.kind === "count") {
          ops.count(p);
          return;
        }
        if (p.kind === "decision") {
          ops.decide(p.id, p.decision);
          return;
        }
        throw Error("\u0644\u0627 \u064A\u0648\u062C\u062F \u0625\u062C\u0631\u0627\u0621 \u0642\u0627\u0628\u0644 \u0644\u0644\u062A\u0646\u0641\u064A\u0630");
      }
      module.exports = { plan, execute };
    }
  });

  // src/pharmacy-agents.cjs
  var require_pharmacy_agents = __commonJS({
    "src/pharmacy-agents.cjs"(exports, module) {
      var normalize = (s) => s.toLowerCase().replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "\u0627").replace(/ى/g, "\u064A").replace(/ة/g, "\u0647").trim();
      var includesAny = (s, words) => words.some((w) => s.includes(normalize(w)));
      function operationalIntent(question) {
        const q = normalize(String(question || "")).replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
        if (!q || q.length > 500) return null;
        if (includesAny(q, ["\u0628\u0631\u0645\u062C\u0647", "\u0643\u0648\u062F \u0628\u0631\u0645\u062C\u064A", "\u0628\u0627\u064A\u062B\u0648\u0646", "\u062C\u0627\u0641\u0627\u0633\u0643\u0631\u064A\u0628\u062A", "\u0633\u064A\u0627\u0633\u0647", "\u0643\u0648\u0631\u0647", "\u0641\u0648\u062A\u0628\u0648\u0644", "\u0637\u0628\u062E", "\u0648\u0635\u0641\u0647 \u0627\u0643\u0644", "\u0633\u0641\u0631", "\u0628\u0648\u0631\u0635\u0647", "\u0627\u0633\u0647\u0645", "bitcoin", "football", "python", "recipe", "weather", "politics", "joke"])) return null;
        const stockContext = includesAny(q, ["\u0627\u0635\u0646\u0627\u0641", "\u0635\u0646\u0641", "\u0627\u062F\u0648\u064A\u0647", "\u0645\u062E\u0632\u0648\u0646", "\u0635\u064A\u062F\u0644\u064A\u0647", "\u0639\u0646\u062F\u0646\u0627", "\u0639\u0646\u062F\u0643", "\u0646\u0648\u0627\u0642\u0635", "\u0627\u0644\u0645\u062A\u0627\u062D", "\u0645\u062A\u0648\u0641\u0631", "products", "inventory", "stock"]);
        const low = includesAny(q, ["\u0646\u0648\u0627\u0642\u0635", "\u0646\u0627\u0642\u0635", "\u0646\u0642\u0635", "\u062E\u0644\u0635", "\u062E\u0644\u0635\u062A", "\u062E\u0644\u0635\u0627\u0646", "\u0646\u0641\u062F", "\u0646\u0641\u0627\u0630", "\u0645\u0634 \u0645\u0648\u062C\u0648\u062F", "low stock", "shortages", "out of stock", "running out", "reorder"]);
        if (low && (stockContext || /^(ايه |ما هي |اعرض |عايز اعرف |عاوز اعرف )?(النواقص|نواقص|الناقص|الناقصه|ناقصه|ناقص|shortages)$/.test(q))) return "shortage";
        const expiry = includesAny(q, ["\u0635\u0644\u0627\u062D\u064A\u0629", "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0647", "\u0635\u0644\u0627\u062D\u064A\u0647", "\u0627\u0646\u062A\u0647\u0627\u0621", "\u0645\u0646\u062A\u0647\u064A", "\u0645\u0646\u062A\u0647\u064A\u0647", "expiry", "expiration", "expiring"]);
        if (expiry && (stockContext || includesAny(q, ["\u062A\u0634\u063A\u064A\u0644\u0647", "\u062A\u0634\u063A\u064A\u0644\u0627\u062A", "\u0642\u0631\u0628 \u0627\u0646\u062A\u0647\u0627\u0621", "\u0642\u0631\u0628 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0647", "expiry", "expiration", "expiring"]))) return "expiry";
        const count = includesAny(q, ["\u062C\u0631\u062F", "\u0627\u0644\u0645\u062E\u0632\u0648\u0646", "\u0631\u0635\u064A\u062F", "inventory", "stock"]);
        if (count && !includesAny(q, ["\u062C\u0631\u0639\u0647", "\u062C\u0631\u0639\u0627\u062A", "\u0627\u0639\u0631\u0627\u0636", "\u0639\u0644\u0627\u062C", "\u062A\u0634\u062E\u064A\u0635"])) return "inventory";
        if (includesAny(q, ["\u0645\u0628\u064A\u0639\u0627\u062A", "\u0627\u0644\u0645\u0631\u062A\u062C\u0639\u0627\u062A", "sales report", "sales today"]) && !includesAny(q, ["\u0633\u062C\u0644 \u0628\u064A\u0639", "\u0627\u0639\u0645\u0644 \u0628\u064A\u0639"])) return "sales";
        return null;
      }
      function answer(question, state) {
        const q = normalize(String(question || ""));
        if (!q || q.length > 500) return { reply: null };
        const intent = operationalIntent(q), en = !/[\u0600-\u06ff]/.test(q);
        if (intent === "shortage") {
          const rows = (state.products || []).filter((p) => (p.available ?? p.quantity) < p.minimum);
          return { agent: en ? "Stock agent" : "\u0648\u0643\u064A\u0644 \u0627\u0644\u0646\u0648\u0627\u0642\u0635", reply: rows.map((p) => p.name + " \xB7 " + (p.branch_name || "") + " (" + (p.available ?? p.quantity) + " / " + p.minimum + ")").join("\n") || (en ? "No recorded shortages." : "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u0648\u0627\u0642\u0635 \u0645\u0633\u062C\u0644\u0629.") };
        }
        if (intent === "expiry") return { agent: en ? "Expiry agent" : "\u0648\u0643\u064A\u0644 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629", reply: (state.report?.expiry || []).map((p) => p.name + " \xB7 " + p.expiry).join("\n") || (en ? "No expiry alerts." : "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0635\u0644\u0627\u062D\u064A\u0629 \u062E\u0644\u0627\u0644 \u0669\u0660 \u064A\u0648\u0645\u064B\u0627.") };
        if (intent === "inventory") return { agent: en ? "Inventory agent" : "\u0648\u0643\u064A\u0644 \u0627\u0644\u062C\u0631\u062F", reply: en ? "Recorded inventory: " + (state.products || []).length + " products, " + (state.report?.units || 0) + " units." : "\u0627\u0644\u0645\u062E\u0632\u0648\u0646 \u0627\u0644\u0645\u0633\u062C\u0644 \u064A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 " + (state.products || []).length + " \u0635\u0646\u0641\u064B\u0627 \u0648" + (state.report?.units || 0) + " \u0648\u062D\u062F\u0629. \u0633\u062C\u0651\u0644 \u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0641\u0639\u0644\u064A \u0645\u0646 \u0642\u0633\u0645 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u062E\u0632\u0648\u0646." };
        if (intent === "sales") return { agent: en ? "Reports agent" : "\u0648\u0643\u064A\u0644 \u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631", reply: (state.salesSummary || []).map((s) => s.branch_name + " \xB7 " + s.revenue + " EGP").join("\n") || (en ? "No recorded sales." : "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0628\u064A\u0639\u0627\u062A \u0645\u0633\u062C\u0644\u0629 \u0641\u064A \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u062E\u062A\u0627\u0631.") };
        if (includesAny(q, ["\u062C\u0631\u0639\u0647", "\u062C\u0631\u0639\u0627\u062A", "\u062F\u0648\u0627\u0621", "\u0627\u062F\u0648\u064A\u0647", "\u0639\u0644\u0627\u062C", "\u0645\u0631\u0636", "\u0627\u0639\u0631\u0627\u0636", "dose", "medicine", "treatment"])) return { agent: "\u0648\u0643\u064A\u0644 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062F\u0648\u0627\u0626\u064A\u0629", reply: "\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062F\u0648\u0627\u0626\u064A\u0629 \u062A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 \u0627\u0644\u062D\u0627\u0644\u0629 \u0648\u0627\u0644\u0639\u0645\u0631 \u0648\u0627\u0644\u0623\u062F\u0648\u064A\u0629 \u0627\u0644\u0623\u062E\u0631\u0649. \u0644\u0627 \u0623\u0633\u062A\u0637\u064A\u0639 \u062A\u0634\u062E\u064A\u0635 \u0645\u0631\u0636 \u0623\u0648 \u062A\u062D\u062F\u064A\u062F \u0639\u0644\u0627\u062C \u0623\u0648 \u062C\u0631\u0639\u0629 \u0634\u062E\u0635\u064A\u0629. \u0631\u0627\u062C\u0639 \u0627\u0644\u0635\u064A\u062F\u0644\u064A \u0623\u0648 \u0627\u0644\u0637\u0628\u064A\u0628." };
        return { reply: null };
      }
      module.exports = { answer, operationalIntent };
    }
  });

  // src/medical-education.cjs
  var require_medical_education = __commonJS({
    "src/medical-education.cjs"(exports, module) {
      var topics = [
        { keys: ["\u0648\u0638\u0627\u0626\u0641 \u0627\u0644\u0643\u0628\u062F", "\u0627\u0644\u0643\u0628\u062F", "liver"], ar: ["\u0627\u0644\u0643\u0628\u062F \u064A\u0633\u0627\u0639\u062F \u0641\u064A \u0645\u0639\u0627\u0644\u062C\u0629 \u0627\u0644\u0645\u063A\u0630\u064A\u0627\u062A \u0648\u0625\u0646\u062A\u0627\u062C \u0627\u0644\u0635\u0641\u0631\u0627\u0621 \u0648\u0627\u0644\u062A\u0639\u0627\u0645\u0644 \u0645\u0639 \u0643\u062B\u064A\u0631 \u0645\u0646 \u0627\u0644\u0623\u062F\u0648\u064A\u0629.", "\u0642\u062F \u062A\u0634\u0645\u0644 \u0641\u062D\u0648\u0635\u0647 \u0625\u0646\u0632\u064A\u0645\u0627\u062A \u0627\u0644\u0643\u0628\u062F \u0648\u0627\u0644\u0628\u064A\u0644\u064A\u0631\u0648\u0628\u064A\u0646. \u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u064A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 \u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0635\u062D\u064A \u0648\u0627\u0644\u0641\u062D\u0635."], en: ["The liver processes nutrients, produces bile and helps metabolize many medicines.", "Liver tests may include enzymes and bilirubin. Results need clinical context."] },
        { keys: ["\u0648\u0638\u0627\u0626\u0641 \u0627\u0644\u0643\u0644\u0649", "\u0627\u0644\u0643\u0644\u0649", "kidney", "kidneys"], ar: ["\u0627\u0644\u0643\u0644\u064A\u062A\u0627\u0646 \u062A\u0631\u0634\u062D\u0627\u0646 \u0627\u0644\u062F\u0645 \u0648\u062A\u0646\u0638\u0645\u0627\u0646 \u0627\u0644\u0633\u0648\u0627\u0626\u0644 \u0648\u0627\u0644\u0623\u0645\u0644\u0627\u062D \u0648\u062A\u0633\u0627\u0639\u062F\u0627\u0646 \u0641\u064A \u0636\u0628\u0637 \u0636\u063A\u0637 \u0627\u0644\u062F\u0645.", "\u062A\u064F\u0633\u062A\u062E\u062F\u0645 \u0641\u062D\u0648\u0635 \u0645\u062B\u0644 \u0627\u0644\u0643\u0631\u064A\u0627\u062A\u064A\u0646\u064A\u0646 \u0648\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0628\u0648\u0644 \u0644\u062A\u0642\u064A\u064A\u0645 \u0648\u0638\u0627\u0626\u0641 \u0627\u0644\u0643\u0644\u0649."], en: ["The kidneys filter blood, regulate fluid and salts, and help control blood pressure.", "Creatinine and urine tests are among the tools used to assess kidney function."] },
        { keys: ["\u0627\u0644\u0642\u0644\u0628", "heart", "cardiology"], ar: ["\u064A\u0636\u062E \u0627\u0644\u0642\u0644\u0628 \u0627\u0644\u062F\u0645 \u0639\u0628\u0631 \u0627\u0644\u0634\u0631\u0627\u064A\u064A\u0646 \u0648\u0627\u0644\u0631\u0626\u062A\u064A\u0646 \u0644\u062A\u0648\u0635\u064A\u0644 \u0627\u0644\u0623\u0643\u0633\u062C\u064A\u0646 \u0625\u0644\u0649 \u0627\u0644\u062C\u0633\u0645.", "\u062A\u062E\u062A\u0644\u0641 \u0623\u0645\u0631\u0627\u0636 \u0627\u0644\u0642\u0644\u0628 \u0641\u064A \u0623\u0633\u0628\u0627\u0628\u0647\u0627 \u0648\u0641\u062D\u0648\u0635\u0647\u0627. \u0623\u0644\u0645 \u0627\u0644\u0635\u062F\u0631 \u0627\u0644\u062C\u062F\u064A\u062F \u0623\u0648 \u0636\u064A\u0642 \u0627\u0644\u0646\u0641\u0633 \u0627\u0644\u0634\u062F\u064A\u062F \u064A\u0633\u062A\u0644\u0632\u0645 \u0631\u0639\u0627\u064A\u0629 \u0637\u0627\u0631\u0626\u0629."], en: ["The heart pumps blood through the lungs and body to deliver oxygen.", "Heart conditions vary in cause and evaluation. New chest pain or severe breathlessness needs emergency care."] },
        { keys: ["\u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u062F\u0645", "\u0635\u0648\u0631\u0647 \u0627\u0644\u062F\u0645", "blood test", "cbc"], ar: ["\u062A\u062D\u0644\u064A\u0644 \u0635\u0648\u0631\u0629 \u0627\u0644\u062F\u0645 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u064A\u0642\u064A\u0633 \u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u062F\u0645 \u0627\u0644\u062D\u0645\u0631\u0627\u0621 \u0648\u0627\u0644\u0628\u064A\u0636\u0627\u0621 \u0648\u0627\u0644\u0635\u0641\u0627\u0626\u062D \u0648\u0627\u0644\u0647\u064A\u0645\u0648\u063A\u0644\u0648\u0628\u064A\u0646.", "\u0642\u062F \u064A\u0633\u0627\u0639\u062F \u0641\u064A \u062A\u0642\u064A\u064A\u0645 \u0641\u0642\u0631 \u0627\u0644\u062F\u0645 \u0623\u0648 \u0627\u0644\u0639\u062F\u0648\u0649\u060C \u0648\u062A\u064F\u0641\u0633\u0631 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0645\u0639 \u0627\u0644\u0623\u0639\u0631\u0627\u0636 \u0648\u0627\u0644\u0641\u062D\u0635."], en: ["A complete blood count measures red cells, white cells, platelets and hemoglobin.", "It can help evaluate anemia or infection. Results should be interpreted in clinical context."] },
        { keys: ["\u0644\u0642\u0627\u062D", "\u062A\u0637\u0639\u064A\u0645", "vaccination", "vaccine"], ar: ["\u0627\u0644\u0644\u0642\u0627\u062D\u0627\u062A \u062A\u062F\u0631\u0628 \u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u0645\u0646\u0627\u0639\u064A \u0639\u0644\u0649 \u0627\u0644\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0645\u0633\u0628\u0628\u0627\u062A \u0623\u0645\u0631\u0627\u0636 \u0645\u062D\u062F\u062F\u0629.", "\u062A\u062E\u062A\u0644\u0641 \u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0648\u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u0639\u0645\u0631 \u0648\u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0635\u062D\u064A\u0629 \u0648\u0646\u0648\u0639 \u0627\u0644\u0644\u0642\u0627\u062D. \u0631\u0627\u062C\u0639 \u062C\u0647\u0629 \u0635\u062D\u064A\u0629 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u062C\u062F\u0648\u0644 \u0627\u0644\u0645\u0646\u0627\u0633\u0628."], en: ["Vaccines train the immune system to recognize specific disease threats.", "Schedules and precautions vary with age, health and vaccine type. Check with a healthcare professional."] },
        { keys: ["\u0627\u0644\u0645\u0639\u062F\u0647", "\u0627\u0631\u062A\u062C\u0627\u0639", "GERD", "stomach", "acid reflux"], ar: ["\u0627\u0644\u0627\u0631\u062A\u062C\u0627\u0639 \u064A\u062D\u062F\u062B \u0639\u0646\u062F\u0645\u0627 \u064A\u0639\u0648\u062F \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0639\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0631\u064A\u0621 \u0648\u0642\u062F \u064A\u0633\u0628\u0628 \u062D\u0631\u0642\u0629 \u0623\u0648 \u0637\u0639\u0645\u064B\u0627 \u062D\u0627\u0645\u0636\u064A\u064B\u0627.", "\u062A\u0648\u062C\u062F \u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0641\u064A \u0646\u0645\u0637 \u0627\u0644\u062D\u064A\u0627\u0629 \u0648\u0623\u062F\u0648\u064A\u0629 \u062A\u0642\u0644\u0644 \u0627\u0644\u062D\u0645\u0636\u060C \u0648\u064A\u062D\u062A\u0627\u062C \u0627\u0633\u062A\u0645\u0631\u0627\u0631 \u0627\u0644\u0623\u0639\u0631\u0627\u0636 \u0623\u0648 \u0635\u0639\u0648\u0628\u0629 \u0627\u0644\u0628\u0644\u0639 \u0625\u0644\u0649 \u062A\u0642\u064A\u064A\u0645 \u0637\u0628\u064A."], en: ["Acid reflux occurs when stomach contents move into the esophagus and may cause heartburn.", "Lifestyle measures and acid-reducing medicines can help. Persistent symptoms or difficulty swallowing warrant medical review."] },
        { keys: ["\u0628\u0627\u0631\u0627\u0633\u064A\u062A\u0627\u0645\u0648\u0644", "\u0628\u0646\u0627\u062F\u0648\u0644", "paracetamol", "acetaminophen", "panadol"], ar: ["\u0627\u0644\u0628\u0627\u0631\u0627\u0633\u064A\u062A\u0627\u0645\u0648\u0644 \u0645\u0633\u0643\u0646 \u0644\u0644\u0623\u0644\u0645 \u0648\u062E\u0627\u0641\u0636 \u0644\u0644\u062D\u0631\u0627\u0631\u0629. \u064A\u064F\u0633\u062A\u062E\u062F\u0645 \u0639\u0627\u062F\u0629 \u0644\u0644\u0635\u062F\u0627\u0639 \u0648\u0622\u0644\u0627\u0645 \u0627\u0644\u062C\u0633\u0645.", "\u0642\u062F \u064A\u0633\u0628\u0628 \u062A\u062C\u0627\u0648\u0632 \u0627\u0644\u062C\u0631\u0639\u0629 \u0627\u0644\u0645\u0648\u0635\u0649 \u0628\u0647\u0627 \u062A\u0644\u0641 \u0627\u0644\u0643\u0628\u062F\u060C \u0648\u0642\u062F \u064A\u0648\u062C\u062F \u0641\u064A \u0623\u0643\u062B\u0631 \u0645\u0646 \u0645\u0633\u062A\u062D\u0636\u0631 \u0641\u064A \u0627\u0644\u0648\u0642\u062A \u0646\u0641\u0633\u0647."], en: ["Paracetamol is a pain reliever and fever reducer used for headaches and body aches.", "Excess use can damage the liver. Check combination products for the same ingredient."] },
        { keys: ["\u0627\u064A\u0628\u0648\u0628\u0631\u0648\u0641\u064A\u0646", "\u0628\u0631\u0648\u0641\u064A\u0646", "ibuprofen", "brufen"], ar: ["\u0627\u0644\u0625\u064A\u0628\u0648\u0628\u0631\u0648\u0641\u064A\u0646 \u0645\u0646 \u0645\u0636\u0627\u062F\u0627\u062A \u0627\u0644\u0627\u0644\u062A\u0647\u0627\u0628 \u063A\u064A\u0631 \u0627\u0644\u0633\u062A\u064A\u0631\u0648\u064A\u062F\u064A\u0629\u060C \u0648\u064A\u062E\u0641\u0641 \u0627\u0644\u0623\u0644\u0645 \u0648\u0627\u0644\u0627\u0644\u062A\u0647\u0627\u0628 \u0648\u0627\u0644\u062D\u0631\u0627\u0631\u0629.", "\u0642\u062F \u064A\u0633\u0628\u0628 \u062A\u0647\u064A\u062C \u0627\u0644\u0645\u0639\u062F\u0629 \u0623\u0648 \u0627\u0644\u0646\u0632\u064A\u0641 \u0648\u0645\u0634\u0643\u0644\u0627\u062A \u0627\u0644\u0643\u0644\u0649. \u064A\u062D\u062A\u0627\u062C \u0645\u0631\u0627\u062C\u0639\u0629 \u0645\u062E\u062A\u0635 \u062E\u0635\u0648\u0635\u064B\u0627 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u062D\u0645\u0644 \u0623\u0648 \u0645\u0639 \u0645\u0645\u064A\u0639\u0627\u062A \u0627\u0644\u062F\u0645."], en: ["Ibuprofen is a nonsteroidal anti-inflammatory drug used for pain, inflammation and fever.", "It can cause stomach bleeding and kidney problems. Ask a clinician about use during pregnancy or with blood thinners."] },
        { keys: ["\u0645\u0636\u0627\u062F \u062D\u064A\u0648\u064A", "\u0627\u0644\u0645\u0636\u0627\u062F\u0627\u062A \u0627\u0644\u062D\u064A\u0648\u064A\u0647", "antibiotic", "amoxicillin", "\u0627\u0645\u0648\u0643\u0633\u064A\u0633\u064A\u0644\u064A\u0646"], ar: ["\u0627\u0644\u0645\u0636\u0627\u062F\u0627\u062A \u0627\u0644\u062D\u064A\u0648\u064A\u0629 \u062A\u0639\u0627\u0644\u062C \u0628\u0639\u0636 \u0627\u0644\u0639\u062F\u0648\u0649 \u0627\u0644\u0628\u0643\u062A\u064A\u0631\u064A\u0629\u060C \u0648\u0644\u0627 \u062A\u0639\u0627\u0644\u062C \u0646\u0632\u0644\u0627\u062A \u0627\u0644\u0628\u0631\u062F \u0627\u0644\u0641\u064A\u0631\u0648\u0633\u064A\u0629.", "\u0642\u062F \u062A\u0633\u0628\u0628 \u062D\u0633\u0627\u0633\u064A\u0629 \u0623\u0648 \u0625\u0633\u0647\u0627\u0644\u064B\u0627\u060C \u0648\u064A\u062D\u062F\u062F \u0627\u0644\u0637\u0628\u064A\u0628 \u0627\u0644\u062D\u0627\u062C\u0629 \u0625\u0644\u064A\u0647\u0627 \u0648\u0646\u0648\u0639\u0647\u0627. \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647 \u062F\u0648\u0646 \u062F\u0627\u0639 \u064A\u0632\u064A\u062F \u0645\u0642\u0627\u0648\u0645\u0629 \u0627\u0644\u0628\u0643\u062A\u064A\u0631\u064A\u0627."], en: ["Antibiotics treat certain bacterial infections and do not treat viral colds.", "They may cause allergy or diarrhea. A clinician should determine whether an antibiotic is needed."] },
        { keys: ["\u0633\u0643\u0631\u064A", "\u0627\u0644\u0633\u0643\u0631 \u0641\u064A \u0627\u0644\u062F\u0645", "diabetes", "blood sugar", "insulin", "\u0627\u0646\u0633\u0648\u0644\u064A\u0646"], ar: ["\u0627\u0644\u0633\u0643\u0631\u064A \u062D\u0627\u0644\u0629 \u064A\u0631\u062A\u0641\u0639 \u0641\u064A\u0647\u0627 \u0633\u0643\u0631 \u0627\u0644\u062F\u0645 \u0628\u0633\u0628\u0628 \u0646\u0642\u0635 \u0627\u0644\u0625\u0646\u0633\u0648\u0644\u064A\u0646 \u0623\u0648 \u0636\u0639\u0641 \u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0627\u0644\u062C\u0633\u0645 \u0644\u0647.", "\u0642\u062F \u062A\u0634\u0645\u0644 \u0639\u0644\u0627\u0645\u0627\u062A\u0647 \u0627\u0644\u0639\u0637\u0634 \u0648\u0643\u062B\u0631\u0629 \u0627\u0644\u062A\u0628\u0648\u0644 \u0648\u0627\u0644\u062A\u0639\u0628. \u064A\u0639\u062A\u0645\u062F \u0627\u0644\u062A\u0634\u062E\u064A\u0635 \u0639\u0644\u0649 \u062A\u062D\u0627\u0644\u064A\u0644 \u064A\u062D\u062F\u062F\u0647\u0627 \u0627\u0644\u0637\u0628\u064A\u0628\u060C \u0648\u062A\u062E\u062A\u0644\u0641 \u062E\u0637\u0629 \u0627\u0644\u0639\u0644\u0627\u062C \u062D\u0633\u0628 \u0627\u0644\u0646\u0648\u0639 \u0648\u0627\u0644\u062D\u0627\u0644\u0629."], en: ["Diabetes involves elevated blood glucose due to insufficient insulin or reduced response to it.", "Possible symptoms include thirst, frequent urination and fatigue. Diagnosis requires testing and treatment varies by type."] },
        { keys: ["\u0636\u063A\u0637 \u0627\u0644\u062F\u0645", "\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0636\u063A\u0637", "hypertension", "blood pressure"], ar: ["\u0627\u0631\u062A\u0641\u0627\u0639 \u0636\u063A\u0637 \u0627\u0644\u062F\u0645 \u064A\u0639\u0646\u064A \u0623\u0646 \u0636\u063A\u0637 \u0627\u0644\u062F\u0645 \u0639\u0644\u0649 \u062C\u062F\u0631\u0627\u0646 \u0627\u0644\u0634\u0631\u0627\u064A\u064A\u0646 \u0645\u0631\u062A\u0641\u0639 \u0628\u0635\u0648\u0631\u0629 \u0645\u0633\u062A\u0645\u0631\u0629.", "\u063A\u0627\u0644\u0628\u064B\u0627 \u0644\u0627 \u064A\u0633\u0628\u0628 \u0623\u0639\u0631\u0627\u0636\u064B\u0627 \u0648\u0627\u0636\u062D\u0629. \u064A\u0639\u062A\u0645\u062F \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0639\u0644\u0649 \u0642\u064A\u0627\u0633\u0627\u062A \u0645\u062A\u0643\u0631\u0631\u0629 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0637\u0628\u064A\u0628."], en: ["Hypertension means blood pressure remains elevated over time.", "It often has no obvious symptoms. Assessment uses repeated measurements and clinical review."] },
        { keys: ["\u0628\u0631\u062F", "\u0627\u0644\u0627\u0646\u0641\u0644\u0648\u0646\u0632\u0627", "\u0627\u0646\u0641\u0644\u0648\u0646\u0632\u0627", "\u0646\u0632\u0644\u0647 \u0627\u0644\u0628\u0631\u062F", "cold", "flu", "influenza"], ar: ["\u0646\u0632\u0644\u0627\u062A \u0627\u0644\u0628\u0631\u062F \u0648\u0627\u0644\u0625\u0646\u0641\u0644\u0648\u0646\u0632\u0627 \u0639\u062F\u0648\u0649 \u0641\u064A\u0631\u0648\u0633\u064A\u0629 \u0641\u064A \u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u062A\u0646\u0641\u0633\u064A. \u0627\u0644\u0625\u0646\u0641\u0644\u0648\u0646\u0632\u0627 \u0642\u062F \u062A\u0628\u062F\u0623 \u0641\u062C\u0623\u0629 \u0645\u0639 \u062D\u0631\u0627\u0631\u0629 \u0648\u0622\u0644\u0627\u0645 \u0623\u0634\u062F.", "\u0627\u0644\u0631\u0627\u062D\u0629 \u0648\u0627\u0644\u0633\u0648\u0627\u0626\u0644 \u0642\u062F \u062A\u0633\u0627\u0639\u062F. \u0635\u0639\u0648\u0628\u0629 \u0627\u0644\u062A\u0646\u0641\u0633 \u0623\u0648 \u0623\u0644\u0645 \u0627\u0644\u0635\u062F\u0631 \u062A\u0633\u062A\u0644\u0632\u0645 \u062A\u0642\u064A\u064A\u0645\u064B\u0627 \u0639\u0627\u062C\u0644\u064B\u0627."], en: ["Colds and influenza are viral respiratory infections. Flu often starts more suddenly with fever and aches.", "Rest and fluids may help. Trouble breathing or chest pain needs urgent assessment."] },
        { keys: ["\u062D\u0633\u0627\u0633\u064A\u0647", "\u062D\u0633\u0627\u0633\u064A\u0647 \u0627\u0644\u0627\u0646\u0641", "antihistamine", "allergy", "cetirizine", "\u0633\u064A\u062A\u0631\u064A\u0632\u064A\u0646"], ar: ["\u0627\u0644\u062D\u0633\u0627\u0633\u064A\u0629 \u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0645\u0646\u0627\u0639\u064A\u0629 \u0644\u0645\u0627\u062F\u0629 \u0645\u062B\u0644 \u0627\u0644\u063A\u0628\u0627\u0631 \u0623\u0648 \u062D\u0628\u0648\u0628 \u0627\u0644\u0644\u0642\u0627\u062D. \u0642\u062F \u062A\u0633\u0628\u0628 \u0639\u0637\u0633\u064B\u0627 \u0648\u062D\u0643\u0629 \u0648\u0633\u064A\u0644\u0627\u0646 \u0627\u0644\u0623\u0646\u0641.", "\u0645\u0636\u0627\u062F\u0627\u062A \u0627\u0644\u0647\u064A\u0633\u062A\u0627\u0645\u064A\u0646 \u0642\u062F \u062A\u062E\u0641\u0641 \u0628\u0639\u0636 \u0627\u0644\u0623\u0639\u0631\u0627\u0636\u060C \u0648\u0642\u062F \u064A\u0633\u0628\u0628 \u0628\u0639\u0636\u0647\u0627 \u0627\u0644\u0646\u0639\u0627\u0633. \u062A\u0648\u0631\u0645 \u0627\u0644\u0644\u0633\u0627\u0646 \u0623\u0648 \u0635\u0639\u0648\u0628\u0629 \u0627\u0644\u062A\u0646\u0641\u0633 \u062D\u0627\u0644\u0629 \u0637\u0627\u0631\u0626\u0629."], en: ["Allergy is an immune response to substances such as pollen or dust. It can cause sneezing and itching.", "Antihistamines may relieve symptoms and some cause drowsiness. Tongue swelling or breathing difficulty is an emergency."] },
        { keys: ["\u0635\u062F\u0627\u0639", "\u0634\u0642\u064A\u0642\u0647", "migraine", "headache"], ar: ["\u0644\u0644\u0635\u062F\u0627\u0639 \u0623\u0633\u0628\u0627\u0628 \u0645\u062A\u0639\u062F\u062F\u0629\u060C \u0648\u0645\u0646\u0647\u0627 \u0635\u062F\u0627\u0639 \u0627\u0644\u062A\u0648\u062A\u0631 \u0648\u0627\u0644\u0635\u062F\u0627\u0639 \u0627\u0644\u0646\u0635\u0641\u064A. \u0642\u062F \u064A\u0635\u0627\u062D\u0628 \u0627\u0644\u0635\u062F\u0627\u0639 \u0627\u0644\u0646\u0635\u0641\u064A \u063A\u062B\u064A\u0627\u0646 \u0623\u0648 \u062D\u0633\u0627\u0633\u064A\u0629 \u0644\u0644\u0636\u0648\u0621.", "\u0627\u0644\u0635\u062F\u0627\u0639 \u0627\u0644\u0645\u0641\u0627\u062C\u0626 \u0627\u0644\u0634\u062F\u064A\u062F \u0623\u0648 \u0627\u0644\u0645\u0635\u062D\u0648\u0628 \u0628\u0636\u0639\u0641 \u0623\u0648 \u0627\u0636\u0637\u0631\u0627\u0628 \u0627\u0644\u0643\u0644\u0627\u0645 \u064A\u062D\u062A\u0627\u062C \u062A\u0642\u064A\u064A\u0645\u064B\u0627 \u0637\u0627\u0631\u0626\u064B\u0627."], en: ["Headaches have many causes, including tension headache and migraine. Migraine may involve nausea or light sensitivity.", "A sudden severe headache or one with weakness or speech changes needs emergency care."] },
        { keys: ["\u0631\u0628\u0648", "asthma", "inhaler", "\u0628\u062E\u0627\u062E"], ar: ["\u0627\u0644\u0631\u0628\u0648 \u0627\u0644\u062A\u0647\u0627\u0628 \u0645\u0632\u0645\u0646 \u0641\u064A \u0645\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u0646\u0641\u0633 \u0642\u062F \u064A\u0633\u0628\u0628 \u0635\u0641\u064A\u0631\u064B\u0627 \u0648\u0633\u0639\u0627\u0644\u064B\u0627 \u0648\u0636\u064A\u0642 \u0646\u0641\u0633.", "\u062A\u062E\u062A\u0644\u0641 \u0627\u0644\u0628\u062E\u0627\u062E\u0627\u062A \u0628\u064A\u0646 \u0623\u062F\u0648\u064A\u0629 \u0644\u0644\u0633\u064A\u0637\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0627\u0644\u062A\u0647\u0627\u0628 \u0648\u0623\u062F\u0648\u064A\u0629 \u0644\u062A\u062E\u0641\u064A\u0641 \u0627\u0644\u0623\u0639\u0631\u0627\u0636. \u0636\u064A\u0642 \u0627\u0644\u0646\u0641\u0633 \u0627\u0644\u0634\u062F\u064A\u062F \u064A\u0633\u062A\u0644\u0632\u0645 \u0631\u0639\u0627\u064A\u0629 \u0639\u0627\u062C\u0644\u0629."], en: ["Asthma is chronic airway inflammation that may cause wheezing, coughing and breathlessness.", "Inhalers can control inflammation or relieve symptoms. Severe breathing difficulty needs urgent care."] },
        { keys: ["\u0641\u064A\u0631\u0648\u0633", "\u0628\u0643\u062A\u064A\u0631\u064A\u0627", "virus", "bacteria", "viral", "bacterial"], ar: ["\u0627\u0644\u0628\u0643\u062A\u064A\u0631\u064A\u0627 \u0643\u0627\u0626\u0646\u0627\u062A \u062E\u0644\u0648\u064A\u0629 \u062F\u0642\u064A\u0642\u0629\u060C \u0628\u064A\u0646\u0645\u0627 \u062A\u0639\u062A\u0645\u062F \u0627\u0644\u0641\u064A\u0631\u0648\u0633\u0627\u062A \u0639\u0644\u0649 \u062E\u0644\u0627\u064A\u0627 \u0627\u0644\u0645\u0636\u064A\u0641 \u0644\u0644\u062A\u0643\u0627\u062B\u0631.", "\u062A\u062E\u062A\u0644\u0641 \u0637\u0631\u0642 \u0627\u0644\u0639\u0644\u0627\u062C \u062D\u0633\u0628 \u0627\u0644\u0633\u0628\u0628. \u0627\u0644\u0645\u0636\u0627\u062F\u0627\u062A \u0627\u0644\u062D\u064A\u0648\u064A\u0629 \u0644\u0627 \u062A\u0639\u0627\u0644\u062C \u0627\u0644\u0639\u062F\u0648\u0649 \u0627\u0644\u0641\u064A\u0631\u0648\u0633\u064A\u0629."], en: ["Bacteria are cellular organisms, while viruses depend on host cells to replicate.", "Treatment depends on the cause. Antibiotics do not treat viral infections."] },
        { keys: ["\u0641\u064A\u062A\u0627\u0645\u064A\u0646", "vitamin", "vitamins", "\u062D\u062F\u064A\u062F", "iron deficiency", "\u0627\u0646\u064A\u0645\u064A\u0627", "anemia"], ar: ["\u0627\u0644\u0641\u064A\u062A\u0627\u0645\u064A\u0646\u0627\u062A \u0639\u0646\u0627\u0635\u0631 \u064A\u062D\u062A\u0627\u062C\u0647\u0627 \u0627\u0644\u062C\u0633\u0645 \u0628\u0643\u0645\u064A\u0627\u062A \u0635\u063A\u064A\u0631\u0629. \u0642\u062F \u064A\u0624\u062F\u064A \u0646\u0642\u0635 \u0628\u0639\u0636 \u0627\u0644\u0639\u0646\u0627\u0635\u0631 \u0645\u062B\u0644 \u0627\u0644\u062D\u062F\u064A\u062F \u0625\u0644\u0649 \u0641\u0642\u0631 \u0627\u0644\u062F\u0645.", "\u0642\u062F \u062A\u0633\u0628\u0628 \u0627\u0644\u0645\u0643\u0645\u0644\u0627\u062A \u0622\u062B\u0627\u0631\u064B\u0627 \u062C\u0627\u0646\u0628\u064A\u0629 \u0623\u0648 \u062A\u062A\u062F\u0627\u062E\u0644 \u0645\u0639 \u0623\u062F\u0648\u064A\u0629. \u064A\u062D\u062F\u062F \u0627\u0644\u0645\u062E\u062A\u0635 \u0627\u0644\u062D\u0627\u062C\u0629 \u0625\u0644\u064A\u0647\u0627 \u0648\u0641\u0642 \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0648\u0627\u0644\u062A\u062D\u0627\u0644\u064A\u0644."], en: ["Vitamins are nutrients needed in small amounts. Iron deficiency can cause anemia.", "Supplements can cause side effects or interactions. A clinician can assess whether they are needed."] },
        { keys: ["\u0627\u0643\u062A\u0626\u0627\u0628", "\u0642\u0644\u0642 \u0646\u0641\u0633\u064A", "\u0627\u0636\u0637\u0631\u0627\u0628 \u0627\u0644\u0642\u0644\u0642", "\u0635\u062D\u0647 \u0646\u0641\u0633\u064A\u0647", "depression", "anxiety disorder", "mental health"], ar: ["\u0627\u0644\u0627\u0643\u062A\u0626\u0627\u0628 \u0648\u0627\u0636\u0637\u0631\u0627\u0628\u0627\u062A \u0627\u0644\u0642\u0644\u0642 \u062D\u0627\u0644\u0627\u062A \u0635\u062D\u064A\u0629 \u0642\u062F \u062A\u0624\u062B\u0631 \u0641\u064A \u0627\u0644\u0646\u0648\u0645 \u0648\u0627\u0644\u062A\u0631\u0643\u064A\u0632 \u0648\u0627\u0644\u062D\u064A\u0627\u0629 \u0627\u0644\u064A\u0648\u0645\u064A\u0629.", "\u064A\u0645\u0643\u0646 \u0644\u0644\u0645\u062E\u062A\u0635 \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0623\u0639\u0631\u0627\u0636 \u0648\u0645\u0646\u0627\u0642\u0634\u0629 \u062E\u064A\u0627\u0631\u0627\u062A \u0645\u062B\u0644 \u0627\u0644\u0639\u0644\u0627\u062C \u0627\u0644\u0646\u0641\u0633\u064A \u0648\u0627\u0644\u0623\u062F\u0648\u064A\u0629 \u0639\u0646\u062F \u0627\u0644\u062D\u0627\u062C\u0629. \u0625\u0630\u0627 \u0643\u0627\u0646 \u0647\u0646\u0627\u0643 \u062E\u0637\u0631 \u0641\u0648\u0631\u064A \u0639\u0644\u0649 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0641\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0637\u0648\u0627\u0631\u0626 \u0623\u0648 \u0634\u062E\u0635 \u0628\u0627\u0644\u063A \u0645\u0648\u062B\u0648\u0642."], en: ["Depression and anxiety disorders can affect sleep, concentration and daily life.", "A qualified professional can assess symptoms and discuss treatment options. Seek immediate help if safety is at risk."] },
        { keys: ["\u062A\u062F\u0627\u062E\u0644\u0627\u062A \u062F\u0648\u0627\u0626\u064A\u0647", "\u062A\u0641\u0627\u0639\u0644 \u062F\u0648\u0627\u0626\u064A", "drug interaction", "drug interactions", "side effects", "\u0627\u062B\u0627\u0631 \u062C\u0627\u0646\u0628\u064A\u0647", "\u0627\u0644\u0627\u062B\u0627\u0631 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0647"], ar: ["\u0627\u0644\u062A\u062F\u0627\u062E\u0644 \u0627\u0644\u062F\u0648\u0627\u0626\u064A \u064A\u062D\u062F\u062B \u0639\u0646\u062F\u0645\u0627 \u064A\u0624\u062B\u0631 \u062F\u0648\u0627\u0621 \u0623\u0648 \u0645\u0643\u0645\u0644 \u0623\u0648 \u0637\u0639\u0627\u0645 \u0641\u064A \u0645\u0641\u0639\u0648\u0644 \u062F\u0648\u0627\u0621 \u0622\u062E\u0631.", "\u0631\u0627\u062C\u0639 \u0627\u0644\u0635\u064A\u062F\u0644\u064A \u0628\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0623\u062F\u0648\u064A\u0629 \u0648\u0627\u0644\u0645\u0643\u0645\u0644\u0627\u062A \u0642\u0628\u0644 \u0627\u0644\u062C\u0645\u0639 \u0628\u064A\u0646\u0647\u0627. \u0644\u0627 \u062A\u0648\u0642\u0641 \u0639\u0644\u0627\u062C\u064B\u0627 \u0645\u0648\u0635\u0648\u0641\u064B\u0627 \u062F\u0648\u0646 \u0645\u0631\u0627\u062C\u0639\u0629 \u0645\u062E\u062A\u0635."], en: ["A drug interaction occurs when another medicine, supplement or food changes a medicine\u2019s effects.", "Review your full medication and supplement list with a pharmacist. Do not stop prescribed treatment without advice."] }
      ];
      var norm = (s) => String(s || "").toLowerCase().replace(/[\u064b-\u065f\u0670]/g, "").replace(/[أإآ]/g, "\u0627").replace(/ى/g, "\u064A").replace(/ة/g, "\u0647").trim();
      var medicalTerms = ["\u0637\u0628", "\u0637\u0628\u064A", "\u0637\u0628\u064A\u0647", "\u0637\u0628\u064A\u0628\u0647", "\u0635\u064A\u062F\u0644\u0647", "\u0635\u064A\u062F\u0644\u064A", "\u062F\u0648\u0627\u0621", "\u0627\u062F\u0648\u064A\u0647", "\u0639\u0644\u0627\u062C", "\u0627\u0645\u0631\u0627\u0636", "\u0645\u0631\u0636", "\u0627\u0639\u0631\u0627\u0636", "\u062C\u0631\u0639\u0647", "\u062C\u0631\u0639\u0627\u062A", "\u062A\u062D\u0644\u064A\u0644 \u0637\u0628\u064A", "\u062A\u0634\u062E\u064A\u0635", "\u0645\u0636\u0627\u0639\u0641\u0627\u062A", "\u0645\u0648\u0627\u0646\u0639", "\u0627\u062B\u0627\u0631 \u062C\u0627\u0646\u0628\u064A\u0647", "\u062A\u062F\u0627\u062E\u0644", "\u0642\u0644\u0628", "\u0643\u0644\u0649", "\u0643\u0628\u062F", "\u0645\u0639\u062F\u0647", "\u0627\u0644\u062A\u0647\u0627\u0628", "\u062C\u0631\u0627\u062D\u0647", "\u062A\u062D\u0627\u0644\u064A\u0644", "\u062D\u0645\u0644", "\u0631\u0636\u0627\u0639\u0647", "\u0647\u0631\u0645\u0648\u0646\u0627\u062A", "\u0644\u0642\u0627\u062D", "medicine", "medical", "pharmacy", "disease", "symptoms", "treatment", "dose", "dosage", "diagnosis", "clinical", "vaccination", "vaccine", "surgery", "blood test", "health"];
      function includes(q, key) {
        const k = norm(key);
        return /[a-z]/.test(k) ? new RegExp("(?:^|[^a-z])" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?:$|[^a-z])", "i").test(q) : q.includes(k);
      }
      function findTopic(q) {
        return topics.map((t) => ({ t, score: Math.max(0, ...t.keys.filter((k) => includes(q, k)).map((k) => k.length)) })).sort((a, b) => b.score - a.score).find((x) => x.score > 0)?.t;
      }
      function educational(question, previous = "") {
        const q = norm(question), english = /[a-z]/i.test(question) && !/[\u0600-\u06ff]/.test(question);
        if (!q || q.length > 500) return { reply: null };
        let topic = findTopic(q);
        const follow = ["\u0627\u0639\u0631\u0627\u0636\u0647", "\u0627\u0639\u0631\u0627\u0636\u0647\u0627", "\u0627\u062B\u0627\u0631\u0647", "\u0645\u0636\u0627\u0639\u0641\u0627\u062A\u0647", "\u0645\u0636\u0627\u0639\u0641\u0627\u062A\u0647\u0627", "\u0627\u0632\u0627\u064A", "\u0637\u064A\u0628", "\u0627\u064A\u0647 \u0643\u0645\u0627\u0646", "\u0644\u064A\u0647", "\u0627\u0644\u0641\u0631\u0642", "side effects", "risks", "how does it work", "tell me more", "what about"].some((k) => includes(q, k));
        if (!topic && follow) topic = findTopic(norm(previous));
        if (!topic && !medicalTerms.some((k) => includes(q, k))) return null;
        const agent = english ? "Medical education agent" : "\u0648\u0643\u064A\u0644 \u0627\u0644\u062A\u062B\u0642\u064A\u0641 \u0627\u0644\u0637\u0628\u064A";
        if (/جرع|dosage|\bdose\b|how much|اخد كام|اخذ كم/.test(q)) return { agent, reply: english ? "The appropriate dose depends on the medicine, age, health conditions and other medicines. Follow the prescription or approved label and consult a pharmacist. I cannot recommend a personal dose." : "\u0627\u0644\u062C\u0631\u0639\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u062A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 \u0627\u0644\u062F\u0648\u0627\u0621 \u0648\u0627\u0644\u0639\u0645\u0631 \u0648\u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0635\u062D\u064A\u0629 \u0648\u0627\u0644\u0623\u062F\u0648\u064A\u0629 \u0627\u0644\u0623\u062E\u0631\u0649. \u0627\u062A\u0628\u0639 \u0627\u0644\u0648\u0635\u0641\u0629 \u0623\u0648 \u0627\u0644\u0646\u0634\u0631\u0629 \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u0648\u0631\u0627\u062C\u0639 \u0627\u0644\u0635\u064A\u062F\u0644\u064A. \u0644\u0627 \u0623\u0642\u062F\u0631 \u0623\u062D\u062F\u062F \u062C\u0631\u0639\u0629 \u0634\u062E\u0635\u064A\u0629." };
        if (topic) {
          const lines = english ? topic.en : topic.ar;
          return { agent, topic: topic.keys[0], reply: lines.join("\n\n") + (english ? "\nGeneral education only." : "\n\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u062A\u062B\u0642\u064A\u0641\u064A\u0629 \u0639\u0627\u0645\u0629.") };
        }
        return { agent, reply: english ? "I can explain general medical topics, including symptoms, medicines, tests and treatment categories. Please name the condition, medicine or test you mean. For personal diagnosis or treatment, consult a qualified clinician." : "\u0623\u0642\u062F\u0631 \u0623\u0634\u0631\u062D \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0639\u0627\u0645\u0629 \u0639\u0646 \u0627\u0644\u0623\u0645\u0631\u0627\u0636 \u0648\u0627\u0644\u0623\u0639\u0631\u0627\u0636 \u0648\u0627\u0644\u0623\u062F\u0648\u064A\u0629 \u0648\u0627\u0644\u062A\u062D\u0627\u0644\u064A\u0644 \u0648\u0641\u0626\u0627\u062A \u0627\u0644\u0639\u0644\u0627\u062C. \u0627\u0630\u0643\u0631 \u0627\u0633\u0645 \u0627\u0644\u062D\u0627\u0644\u0629 \u0623\u0648 \u0627\u0644\u062F\u0648\u0627\u0621 \u0623\u0648 \u0627\u0644\u062A\u062D\u0644\u064A\u0644 \u0648\u0627\u0644\u0633\u0624\u0627\u0644 \u0639\u0646\u0647. \u0627\u0644\u062A\u0634\u062E\u064A\u0635 \u0648\u0627\u0644\u0639\u0644\u0627\u062C \u0627\u0644\u0634\u062E\u0635\u064A \u064A\u062D\u062A\u0627\u062C\u0627\u0646 \u062A\u0642\u064A\u064A\u0645 \u0645\u062E\u062A\u0635." };
      }
      module.exports = { educational, findTopic, norm, topics };
    }
  });

  // src/medication-lookup.cjs
  var require_medication_lookup = __commonJS({
    "src/medication-lookup.cjs"(exports, module) {
      var normalize = (s) => String(s || "").toLowerCase().replace(/[\u064b-\u065f\u0670]/g, "").replace(/[أإآ]/g, "\u0627").replace(/ى/g, "\u064A").replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632)).replace(/[^\p{L}\p{N}]+/gu, " ").trim();
      var contains = (q, k) => k.length >= 3 && (" " + q + " ").includes(" " + k + " ");
      var signature = (p) => [p.ingredient, p.strength, p.form, p.route, p.release_type].map(normalize).join("|");
      var complete = (p) => Number(p.verified) === 1 && [p.ingredient, p.strength, p.form, p.route, p.release_type, p.source, p.reviewed_on].every(Boolean) && p.form !== "other" && p.route !== "other";
      function lookup(question, state) {
        const q = normalize(question), en = !/[\u0600-\u06ff]/.test(question);
        const intent = /موجود|متوفر|متاح|بديل|بدائل|نفس الماده|available|availability|alternative|substitute|in stock|do you have/.test(q);
        const details = /الماده الفعاله|الشكل الدوائي|تركيز|مصدر المراجعه|active ingredient|drug details|review source/.test(q);
        const rows = state.products || [];
        const names = rows.map((p2) => ({ p: p2, score: Math.max(0, ...[p2.name_ar, p2.name_en, p2.sku, p2.barcode].filter(Boolean).map(normalize).filter((k) => contains(q, k)).map((k) => k.length)) })).filter((x) => x.score);
        const exact = rows.some((p2) => [p2.name_ar, p2.name_en, p2.sku, p2.barcode].filter(Boolean).some((k) => normalize(k) === q));
        if (!intent && !details && !exact) return null;
        const agent = en ? "Medication inventory agent" : "\u0648\u0643\u064A\u0644 \u062A\u0648\u0627\u0641\u0631 \u0627\u0644\u0623\u062F\u0648\u064A\u0629";
        const msg = (ar, eng) => ({ agent, reply: en ? eng : ar, medicationLookup: true });
        if (!names.length) return intent || details ? msg("\u0644\u0645 \u0623\u062C\u062F \u0627\u0633\u0645\u064B\u0627 \u0645\u0637\u0627\u0628\u0642\u064B\u0627 \u0641\u064A \u0633\u062C\u0644 \u0627\u0644\u0635\u064A\u062F\u0644\u064A\u0629. \u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645 \u0643\u0645\u0627 \u0647\u0648 \u0639\u0644\u0649 \u0627\u0644\u0639\u0628\u0648\u0629 \u0645\u0639 \u0627\u0644\u062A\u0631\u0643\u064A\u0632 \u0648\u0627\u0644\u0634\u0643\u0644 \u0627\u0644\u062F\u0648\u0627\u0626\u064A. \u0644\u0627 \u0623\u0633\u062A\u0637\u064A\u0639 \u062A\u062D\u062F\u064A\u062F \u0628\u062F\u064A\u0644 \u0645\u0646 \u0627\u0633\u0645 \u063A\u064A\u0631 \u0645\u0633\u062C\u0644.", "No matching name in the pharmacy catalog. Enter the name, strength and dosage form from the package. An unknown name cannot establish an alternative.") : null;
        const best = Math.max(...names.map((x) => x.score));
        const ids = [...new Set(names.filter((x) => x.score === best).map((x) => x.p.id))];
        if (ids.length !== 1) return msg("\u0648\u062C\u062F\u062A \u0623\u0643\u062B\u0631 \u0645\u0646 \u0635\u0646\u0641 \u0645\u0637\u0627\u0628\u0642. \u0627\u0630\u0643\u0631 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 \u0648\u0627\u0644\u062A\u0631\u0643\u064A\u0632 \u0648\u0627\u0644\u0634\u0643\u0644 \u0627\u0644\u062F\u0648\u0627\u0626\u064A \u0623\u0648 \u0627\u0644\u0643\u0648\u062F \u0627\u0644\u062F\u0627\u062E\u0644\u064A.", "Several products match. Specify the full name, strength and form, or the internal code.");
        const matches = rows.filter((p2) => p2.id === ids[0]), p = matches[0], name = p.name || p.name_ar;
        if (details) {
          if (!complete(p)) return msg("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u0648\u0627\u0621 \u0644\u0645 \u062A\u064F\u0648\u062B\u0642 \u0628\u0639\u062F \u0628\u0648\u0627\u0633\u0637\u0629 \u0627\u0644\u0635\u064A\u062F\u0644\u064A \xB7 " + name, "The pharmacist has not yet verified the details for " + name);
          const labels = en ? "Ingredient / Strength / Form / Route / Release" : "\u0627\u0644\u0645\u0627\u062F\u0629 / \u0627\u0644\u062A\u0631\u0643\u064A\u0632 / \u0627\u0644\u0634\u0643\u0644 / \u0627\u0644\u0637\u0631\u064A\u0642 / \u0627\u0644\u062A\u062D\u0631\u0631";
          return msg(name + "\n" + labels + "\n" + [p.ingredient, p.strength, p.form, p.route, p.release_type].join(" \xB7 ") + "\n\u0627\u0644\u0645\u0635\u062F\u0631 " + p.source + " \xB7 " + p.reviewed_on, name + "\n" + labels + "\n" + [p.ingredient, p.strength, p.form, p.route, p.release_type].join(" \xB7 ") + "\nSource " + p.source + " \xB7 " + p.reviewed_on);
        }
        const available = matches.filter((x) => x.available > 0);
        const lines = matches.map((x) => x.branch_name + " \xB7 " + (en ? "usable units: " : "\u0648\u062D\u062F\u0627\u062A \u0635\u0627\u0644\u062D\u0629: ") + (x.available || 0));
        if (available.length) return msg("\u0645\u062A\u0648\u0641\u0631 \u0641\u064A \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u062E\u062A\u0627\u0631 \xB7 " + name + "\n" + lines.join("\n"), "Available in the selected scope \xB7 " + name + "\n" + lines.join("\n"));
        if (!complete(p)) return msg("\u0644\u0627 \u064A\u0648\u062C\u062F \u0631\u0635\u064A\u062F \u0635\u0627\u0644\u062D \u0645\u062A\u0627\u062D \xB7 " + name + "\n" + lines.join("\n") + "\n\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0627\u062F\u0629 \u0648\u0627\u0644\u062A\u0631\u0643\u064A\u0632 \u0648\u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u0637\u0631\u064A\u0642 \u0648\u0627\u0644\u062A\u062D\u0631\u0631 \u062A\u062D\u062A\u0627\u062C \u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0635\u064A\u062F\u0644\u064A \u0642\u0628\u0644 \u0639\u0631\u0636 \u0628\u062F\u0627\u0626\u0644.", "No usable stock \xB7 " + name + "\n" + lines.join("\n") + "\nA pharmacist must verify ingredient, strength, form, route and release type before alternatives can be shown.");
        const seen = /* @__PURE__ */ new Set();
        const alternatives = rows.filter((x) => x.id !== p.id && x.available > 0 && complete(x) && signature(x) === signature(p)).filter((x) => {
          const k = x.id + ":" + x.branch_id;
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });
        if (!alternatives.length) return msg("\u0644\u0627 \u064A\u0648\u062C\u062F \u0631\u0635\u064A\u062F \u0635\u0627\u0644\u062D \xB7 " + name + "\n\u0644\u0645 \u0623\u062C\u062F \u0628\u062F\u064A\u0644\u064B\u0627 \u0645\u0637\u0627\u0628\u0642\u064B\u0627 \u0645\u0648\u062B\u0642\u064B\u0627 \u0648\u0645\u062A\u0648\u0641\u0631\u064B\u0627 \u0641\u064A \u0627\u0644\u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u062E\u062A\u0627\u0631. \u0631\u0627\u062C\u0639 \u0627\u0644\u0635\u064A\u062F\u0644\u064A.", "No usable stock \xB7 " + name + "\nNo verified matching candidate is available in the selected scope. Consult the pharmacist.");
        const list = alternatives.map((x) => x.name + " \xB7 " + x.branch_name + " \xB7 " + x.available + (en ? " units" : " \u0648\u062D\u062F\u0629")).join("\n");
        return msg("\u0644\u0627 \u064A\u0648\u062C\u062F \u0631\u0635\u064A\u062F \u0635\u0627\u0644\u062D \xB7 " + name + "\n\u0628\u062F\u0627\u0626\u0644 \u0645\u062D\u062A\u0645\u0644\u0629 \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0633\u062C\u0644\u0629\n" + list + "\n\u064A\u0644\u0632\u0645 \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0635\u064A\u062F\u0644\u064A \u0644\u0644\u0645\u0644\u0627\u0621\u0645\u0629 \u0642\u0628\u0644 \u0627\u0644\u0635\u0631\u0641.", "No usable stock \xB7 " + name + "\nPotential matches based on recorded details\n" + list + "\nA pharmacist must verify suitability before dispensing.");
      }
      module.exports = { lookup };
    }
  });

  // src/clinical-safety.cjs
  var require_clinical_safety = __commonJS({
    "src/clinical-safety.cjs"(exports, module) {
      var norm = (s) => String(s || "").toLowerCase().replace(/[\u064b-\u065f\u0670]/g, "").replace(/[أإآ]/g, "\u0627").replace(/ى/g, "\u064A").replace(/ة/g, "\u0647").trim();
      var INGREDIENT_ALIASES = [
        ["paracetamol", ["paracetamol", "acetaminophen", "\u0628\u0627\u0631\u0627\u0633\u064A\u062A\u0627\u0645\u0648\u0644", "\u0627\u0628\u064A\u0645\u0648\u0644", "abimol", "\u0628\u0646\u0627\u062F\u0648\u0644", "panadol", "\u0633\u064A\u062A\u0627\u0644", "cetal"]],
        ["ibuprofen", ["ibuprofen", "\u0627\u064A\u0628\u0648\u0628\u0631\u0648\u0641\u064A\u0646", "\u0628\u0631\u0648\u0641\u064A\u0646", "brufen", "advil"]],
        ["diclofenac", ["diclofenac", "\u062F\u064A\u0643\u0644\u0648\u0641\u064A\u0646\u0627\u0643", "\u0641\u0648\u0644\u062A\u0627\u0631\u064A\u0646", "voltaren", "\u0643\u0627\u062A\u0627\u0641\u0644\u0627\u0645", "cataflam"]],
        ["amoxicillin", ["amoxicillin", "\u0627\u0645\u0648\u0643\u0633\u064A\u0633\u064A\u0644\u064A\u0646", "\u0627\u0648\u062C\u0645\u0646\u062A\u064A\u0646", "augmentin", "\u0647\u0627\u064A\u0628\u064A\u0648\u062A\u0643", "hibiotic"]],
        ["omeprazole", ["omeprazole", "\u0627\u0648\u0645\u064A\u0628\u0631\u0627\u0632\u0648\u0644", "\u062C\u0627\u0633\u062A\u0631\u0627\u0632\u0648\u0644", "gastrazol"]],
        ["clopidogrel", ["clopidogrel", "\u0643\u0644\u0648\u0628\u064A\u062F\u0648\u062C\u0631\u064A\u0644", "\u0628\u0644\u0627\u0641\u064A\u0643\u0633", "plavix"]],
        ["warfarin", ["warfarin", "\u0648\u0627\u0631\u0641\u0627\u0631\u064A\u0646", "\u0645\u0627\u0631\u064A\u0641\u0627\u0646", "marevan"]],
        ["aspirin", ["aspirin", "\u0627\u0633\u0628\u0631\u064A\u0646", "\u0627\u0633\u064A\u0628\u0648\u0633\u064A\u062F", "aspocid"]],
        ["insulin", ["insulin", "\u0627\u0646\u0633\u0648\u0644\u064A\u0646", "\u0644\u0627\u0646\u062A\u0648\u0633", "lantus", "\u062C\u0644\u0627\u0631\u062C\u064A\u0646", "glargine"]],
        ["cetirizine", ["cetirizine", "\u0633\u064A\u062A\u0631\u064A\u0632\u064A\u0646", "\u0632\u064A\u0631\u062A\u0643", "zyrtec"]],
        ["amlodipine", ["amlodipine", "\u0627\u0645\u0644\u0648\u062F\u064A\u0628\u064A\u0646", "\u0646\u0648\u0631\u0641\u0627\u0633\u0643", "norvasc"]],
        ["simvastatin", ["simvastatin", "\u0633\u064A\u0645\u0641\u0627\u0633\u062A\u0627\u062A\u064A\u0646", "\u0632\u0648\u0643\u0648\u0631", "zocor"]],
        ["ciprofloxacin", ["ciprofloxacin", "\u0633\u064A\u0628\u0631\u0648\u0641\u0644\u0648\u0643\u0633\u0627\u0633\u064A\u0646", "\u0633\u064A\u0628\u0631\u0648\u0641\u0627\u0631", "ciprofar"]],
        ["calcium", ["calcium", "\u0643\u0627\u0644\u0633\u064A\u0648\u0645", "\u0645\u0636\u0627\u062F \u062D\u0645\u0648\u0636\u0647", "antacid"]],
        ["vitamin_d", ["vitamin d", "\u0641\u064A\u062A\u0627\u0645\u064A\u0646 \u062F"]],
        ["vitamin_c", ["vitamin c", "\u0641\u064A\u062A\u0627\u0645\u064A\u0646 \u0633\u064A"]]
      ];
      var ALLERGY_GROUPS = [
        { key: "penicillin", triggers: ["penicillin", "\u0628\u0646\u0633\u0644\u064A\u0646", "beta-lactam", "\u0628\u064A\u062A\u0627 \u0644\u0627\u0643\u062A\u0627\u0645"], drugs: ["amoxicillin"], labelAr: "\u0628\u0646\u0633\u0644\u064A\u0646 / \u0623\u0645\u0648\u0643\u0633\u064A\u0633\u064A\u0644\u064A\u0646", labelEn: "Penicillin / Amoxicillin" },
        { key: "nsaid", triggers: ["nsaid", "\u0645\u0633\u0643\u0646", "ibuprofen", "\u0627\u064A\u0628\u0648\u0628\u0631\u0648\u0641\u064A\u0646", "diclofenac", "\u062F\u064A\u0643\u0644\u0648\u0641\u064A\u0646\u0627\u0643", "aspirin", "\u0627\u0633\u0628\u0631\u064A\u0646"], drugs: ["ibuprofen", "diclofenac", "aspirin"], labelAr: "\u0645\u0636\u0627\u062F\u0627\u062A \u0627\u0644\u0627\u0644\u062A\u0647\u0627\u0628 \u063A\u064A\u0631 \u0627\u0644\u0633\u062A\u064A\u0631\u0648\u064A\u062F\u064A\u0629 (NSAIDs)", labelEn: "NSAIDs" },
        { key: "paracetamol", triggers: ["paracetamol", "\u0628\u0627\u0631\u0627\u0633\u064A\u062A\u0627\u0645\u0648\u0644", "panadol", "\u0628\u0646\u0627\u062F\u0648\u0644"], drugs: ["paracetamol"], labelAr: "\u0628\u0627\u0631\u0627\u0633\u064A\u062A\u0627\u0645\u0648\u0644", labelEn: "Paracetamol" },
        { key: "sulfa", triggers: ["sulfa", "\u0633\u0644\u0641\u0627"], drugs: [], labelAr: "\u0627\u0644\u0633\u0644\u0641\u0627", labelEn: "Sulfa" }
      ];
      var PAIR_RULES = [
        {
          a: "ibuprofen",
          b: "diclofenac",
          severity: "high",
          ar: "\u0627\u0644\u062C\u0645\u0639 \u0628\u064A\u0646 \u0625\u064A\u0628\u0648\u0628\u0631\u0648\u0641\u064A\u0646 \u0648\u062F\u064A\u0643\u0644\u0648\u0641\u064A\u0646\u0627\u0643 (\u0645\u0636\u0627\u062F\u0627\u0646 \u0644\u0644\u0627\u0644\u062A\u0647\u0627\u0628 \u063A\u064A\u0631 \u0633\u062A\u064A\u0631\u0648\u064A\u062F\u064A\u064A\u0646) \u064A\u0632\u064A\u062F \u062E\u0637\u0631 \u0642\u0631\u062D\u0629 \u0648\u0646\u0632\u064A\u0641 \u0627\u0644\u0645\u0639\u062F\u0629 \u0648\u0625\u062C\u0647\u0627\u062F \u0627\u0644\u0643\u0644\u0649.",
          en: "Combining ibuprofen and diclofenac (two NSAIDs) increases GI bleeding and kidney risk."
        },
        {
          a: "ibuprofen",
          b: "aspirin",
          severity: "moderate",
          ar: "\u0625\u064A\u0628\u0648\u0628\u0631\u0648\u0641\u064A\u0646 \u0642\u062F \u064A\u0642\u0644\u0644 \u0627\u0644\u062A\u0623\u062B\u064A\u0631 \u0627\u0644\u0648\u0642\u0627\u0626\u064A \u0644\u0644\u0623\u0633\u0628\u0631\u064A\u0646 \u0644\u0644\u0642\u0644\u0628 \u0648\u064A\u0632\u064A\u062F \u062E\u0637\u0631 \u062A\u0647\u064A\u062C \u0627\u0644\u0645\u0639\u062F\u0629.",
          en: "Ibuprofen may reduce aspirin\u2019s cardioprotective effect and increase GI irritation."
        },
        {
          a: "ibuprofen",
          b: "warfarin",
          severity: "high",
          ar: "\u0627\u0644\u062C\u0645\u0639 \u0628\u064A\u0646 \u0625\u064A\u0628\u0648\u0628\u0631\u0648\u0641\u064A\u0646 \u0648\u0645\u0636\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u062C\u0644\u0637 (\u0648\u0627\u0631\u0641\u0627\u0631\u064A\u0646) \u064A\u0631\u0641\u0639 \u062E\u0637\u0631 \u0627\u0644\u0646\u0632\u064A\u0641 \u0628\u0635\u0648\u0631\u0629 \u0643\u0628\u064A\u0631\u0629.",
          en: "Combining ibuprofen with warfarin markedly increases bleeding risk."
        },
        {
          a: "omeprazole",
          b: "clopidogrel",
          severity: "high",
          ar: "\u0623\u0648\u0645\u064A\u0628\u0631\u0627\u0632\u0648\u0644 \u0642\u062F \u064A\u0642\u0644\u0644 \u0641\u0639\u0627\u0644\u064A\u0629 \u0643\u0644\u0648\u0628\u064A\u062F\u0648\u062C\u0631\u064A\u0644\u061B \u0631\u0627\u062C\u0639 \u0627\u0644\u0637\u0628\u064A\u0628 \u0623\u0648 \u0627\u0644\u0635\u064A\u062F\u0644\u064A \u0644\u0628\u062F\u064A\u0644 \u0623\u0646\u0633\u0628.",
          en: "Omeprazole may reduce clopidogrel effectiveness; review alternatives."
        },
        {
          a: "amlodipine",
          b: "simvastatin",
          severity: "moderate",
          ar: "\u062A\u0648\u062C\u062F \u062D\u062F\u0648\u062F \u062C\u0631\u0639\u0629 \u0639\u0646\u062F \u0627\u0644\u062C\u0645\u0639 \u0628\u064A\u0646 \u0623\u0645\u0644\u0648\u062F\u064A\u0628\u064A\u0646 \u0648\u0633\u064A\u0645\u0641\u0627\u0633\u062A\u0627\u062A\u064A\u0646\u061B \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062C\u0631\u0639\u0629 \u0627\u0644\u0645\u0633\u062C\u0644\u0629.",
          en: "Dose limits apply when combining amlodipine and simvastatin."
        },
        {
          a: "ciprofloxacin",
          b: "calcium",
          severity: "moderate",
          ar: "\u0627\u0644\u0643\u0627\u0644\u0633\u064A\u0648\u0645 \u0648\u0645\u0636\u0627\u062F\u0627\u062A \u0627\u0644\u062D\u0645\u0648\u0636\u0629 \u062A\u0642\u0644\u0644 \u0627\u0645\u062A\u0635\u0627\u0635 \u0633\u064A\u0628\u0631\u0648\u0641\u0644\u0648\u0643\u0633\u0627\u0633\u064A\u0646\u061B \u064A\u064F\u0641\u0636\u0644 \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u0632\u0645\u0646\u064A \u0628\u064A\u0646\u0647\u0645\u0627.",
          en: "Calcium/antacids reduce ciprofloxacin absorption; separate dosing times."
        },
        {
          a: "paracetamol",
          b: "insulin",
          severity: "info",
          ar: "\u0645\u0644\u0627\u062D\u0638\u0629: \u0631\u0627\u062C\u0639 \u0642\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0633\u0643\u0631 \u0625\u0630\u0627 \u0627\u0633\u062A\u064F\u062E\u062F\u0645\u062A \u0645\u0633\u062A\u062D\u0636\u0631\u0627\u062A \u0645\u0633\u0643\u0646\u0629 \u0645\u0631\u0643\u0651\u0628\u0629 \u0623\u0648 \u0639\u0646\u062F \u0648\u062C\u0648\u062F \u062D\u0645\u0649.",
          en: "Note: Monitor blood glucose carefully during illness or fever."
        }
      ];
      function detectIngredients(product) {
        const hay = norm([product.ingredient, product.name, product.name_ar, product.name_en].filter(Boolean).join(" "));
        const found = /* @__PURE__ */ new Set();
        for (const [canon, aliases] of INGREDIENT_ALIASES) {
          if (aliases.some((a) => hay.includes(norm(a)))) found.add(canon);
        }
        return [...found];
      }
      function checkBasketSafety(products = [], customerAllergies = "") {
        const alerts = [];
        const enriched = products.map((p) => ({ p, ings: detectIngredients(p) }));
        const byIng = /* @__PURE__ */ new Map();
        for (const item of enriched) {
          for (const ing of item.ings) {
            if (!byIng.has(ing)) byIng.set(ing, []);
            byIng.get(ing).push(item.p);
          }
        }
        for (const [ing, list] of byIng) {
          const unique = [...new Map(list.map((x) => [x.id, x])).values()];
          if (unique.length >= 2) {
            const names = unique.map((x) => x.name || x.name_ar).join(" + ");
            const high = ing === "paracetamol" || ing === "ibuprofen" || ing === "diclofenac" || ing === "amoxicillin";
            alerts.push({
              type: "duplicate",
              severity: high ? "high" : "moderate",
              titleAr: ing === "paracetamol" ? "\u062A\u0643\u0631\u0627\u0631 \u0645\u0627\u062F\u0629 \u0628\u0627\u0631\u0627\u0633\u064A\u062A\u0627\u0645\u0648\u0644 (\u062E\u0637\u0631 \u062C\u0631\u0639\u0629 \u0632\u0627\u0626\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0643\u0628\u062F)" : "\u062A\u0643\u0631\u0627\u0631 \u0646\u0641\u0633 \u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0641\u0639\u0627\u0644\u0629 \u0641\u064A \u0627\u0644\u0633\u0644\u0629",
              titleEn: ing === "paracetamol" ? "Duplicate Paracetamol (hepatic overdose risk)" : "Duplicate active ingredient in basket",
              detailAr: `\u0627\u0644\u0623\u0635\u0646\u0627\u0641: ${names}. \u0631\u0627\u062C\u0639 \u0645\u0639 \u0627\u0644\u0645\u0631\u064A\u0636 \u062A\u062C\u0646\u0651\u0628 \u0627\u0644\u062C\u0645\u0639 \u063A\u064A\u0631 \u0627\u0644\u0645\u0642\u0635\u0648\u062F \u0644\u0646\u0641\u0633 \u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0641\u0639\u0627\u0644\u0629.`,
              detailEn: `Items: ${names}. Confirm with patient to avoid unintended duplication.`
            });
          }
        }
        for (const rule of PAIR_RULES) {
          const aItems = enriched.filter((x) => x.ings.includes(rule.a));
          const bItems = enriched.filter((x) => x.ings.includes(rule.b));
          if (aItems.length && bItems.length) {
            const pair = aItems[0].p.name + " + " + bItems[0].p.name;
            alerts.push({
              type: "interaction",
              severity: rule.severity,
              titleAr: "\u062A\u0646\u0628\u064A\u0647 \u062A\u062F\u0627\u062E\u0644 \u062F\u0648\u0627\u0626\u064A \u0645\u062D\u062A\u0645\u0644",
              titleEn: "Potential drug interaction",
              detailAr: `${pair}: ${rule.ar}`,
              detailEn: `${pair}: ${rule.en}`
            });
          }
        }
        const allergyText = norm(customerAllergies);
        if (allergyText) {
          for (const grp of ALLERGY_GROUPS) {
            if (!grp.triggers.some((t) => allergyText.includes(norm(t)))) continue;
            const hits = enriched.filter((x) => x.ings.some((i) => grp.drugs.includes(i)));
            if (hits.length) {
              alerts.push({
                type: "allergy",
                severity: "high",
                titleAr: `\u062A\u062D\u0630\u064A\u0631 \u062D\u0633\u0627\u0633\u064A\u0629 \u0645\u0633\u062C\u0644\u0629: ${grp.labelAr}`,
                titleEn: `Documented allergy alert: ${grp.labelEn}`,
                detailAr: `\u062A\u0639\u0627\u0631\u0636 \u0645\u062D\u062A\u0645\u0644 \u0645\u0639: ${hits.map((h) => h.p.name).join("\u060C ")}. \u0644\u0627 \u062A\u0635\u0631\u0641 \u0642\u0628\u0644 \u0627\u0644\u062A\u062D\u0642\u0642 \u0627\u0644\u0637\u0628\u064A \u0627\u0644\u0643\u0627\u0645\u0644.`,
                detailEn: `Potential conflict with: ${hits.map((h) => h.p.name).join(", ")}. Do not dispense before clinical verification.`
              });
            }
          }
        }
        const hasHigh = alerts.some((a) => a.severity === "high");
        const hasMod = alerts.some((a) => a.severity === "moderate");
        const level = hasHigh ? "high" : hasMod ? "moderate" : "safe";
        return {
          level,
          alerts,
          disclaimerAr: "\u0641\u062D\u0635 \u0645\u0633\u0627\u0639\u062F \u0644\u0644\u0635\u064A\u062F\u0644\u064A \u0648\u0644\u0627 \u064A\u063A\u0646\u064A \u0639\u0646 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0633\u0631\u064A\u0631\u064A\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629.",
          disclaimerEn: "Decision-support aid only; does not replace full pharmacist review."
        };
      }
      module.exports = { checkBasketSafety, detectIngredients };
    }
  });

  // src/sql-adapter.cjs
  var require_sql_adapter = __commonJS({
    "src/sql-adapter.cjs"(exports, module) {
      var SqlAdapter = class {
        constructor(database) {
          this.database = database;
        }
        exec(sql) {
          this.database.exec(sql);
        }
        prepare(sql) {
          const db = this.database;
          const rows = (args) => {
            const stmt = db.prepare(sql);
            try {
              stmt.bind(args);
              const result = [];
              while (stmt.step()) result.push(stmt.getAsObject());
              return result;
            } finally {
              stmt.free();
            }
          };
          return {
            all: (...args) => rows(args),
            get: (...args) => rows(args)[0],
            run: (...args) => {
              db.run(sql, args);
              const last = db.exec("SELECT last_insert_rowid() AS id")[0].values[0][0];
              return { changes: db.getRowsModified(), lastInsertRowid: last };
            }
          };
        }
      };
      module.exports = { SqlAdapter };
    }
  });

  // src/demo-core.cjs
  var require_demo_core = __commonJS({
    "src/demo-core.cjs"(exports, module) {
      var { createOperations } = require_operations();
      var { createInsights } = require_insights();
      var { seedDemoData } = require_seed();
      var init = require_init();
      var runtime = require_agent_runtime();
      var orchestrator = require_ai_orchestrator();
      var { answer } = require_pharmacy_agents();
      var { educational } = require_medical_education();
      var { lookup } = require_medication_lookup();
      var { checkBasketSafety } = require_clinical_safety();
      var { SqlAdapter } = require_sql_adapter();
      function createDemo(database) {
        const db = new SqlAdapter(database);
        init(db);
        const ops = createOperations(db, { demo: true }), insights = createInsights(db, ops);
        seedDemoData(db, ops);
        runtime.review(ops);
        function dispatch(method, url, d, user) {
          const route = url.pathname, branch = url.searchParams.get("branch") || null;
          if (route === "/api/session") return { enabled: true, demoAccounts: true, user };
          if (route === "/api/ai-status") return { configured: false, online: false };
          if (route === "/api/health") return { ok: true, modelEnabled: false };
          if (route === "/api/login") {
            if (d.username === "demo-manager" && d.password === "DemoManager!2026") return { status: 200, user: { username: "demo-manager", role: "manager", branch_id: null } };
            if (d.username === "demo-cashier" && d.password === "DemoCashier!2026") return { status: 200, user: { username: "demo-cashier", role: "cashier", branch_id: 1 } };
            throw Error("\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629");
          }
          if (!user) throw Error("\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0623\u0648\u0644\u064B\u0627");
          if (route === "/api/logout") return { ok: true };
          if (user.role === "cashier") {
            if (route === "/api/state") {
              const s = ops.state(1);
              return { products: s.products.filter((p) => p.branch_id === 1).map(({ id, name, name_ar, name_en, category, sku, barcode, price, branch_id, available, minimum }) => ({ id, name, name_ar, name_en, category, sku, barcode, price, branch_id, available, minimum })), branches: s.branches.filter((b) => b.id === 1), batches: [], customers: [], cashier: true };
            }
            if (!["/api/checkout", "/api/safety-check", "/api/shortage-report"].includes(route) || Number(d.branch_id) !== 1 || d.customer_id || d.customer_phone || d.allergies) throw Error("\u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645 \u0645\u062A\u0627\u062D \u0644\u0644\u0645\u062F\u064A\u0631 \u0641\u0642\u0637");
          }
          if (route === "/api/state") {
            const state = ops.state(branch);
            return { ...state, agentStatus: runtime.inspect(state), modelEnabled: false };
          }
          if (route === "/api/insights") return insights.calculate(branch);
          if (route === "/api/receipt") return ops.getReceipt(url.searchParams.get("id"));
          if (route === "/api/backup") return { exported_at: (/* @__PURE__ */ new Date()).toISOString(), version: "demo", data: ops.state(), insights: insights.calculate() };
          if (route === "/api/export") return ops.exportCsv(url.searchParams.get("type") || "inventory", branch);
          if (route === "/api/shortage-report") return { ok: true, id: insights.addReport(d) };
          if (route === "/api/resolve-report") {
            insights.resolveReport(d.id);
            return { ok: true };
          }
          if (route === "/api/forecast-proposal") return { ok: true, id: insights.propose(d) };
          if (route === "/api/invoice-draft") return { lines: insights.draftFromText(d.text, d.branch_id) };
          if (route === "/api/invoice-orders") return { ok: true, count: insights.draftOrders(d) };
          if (route === "/api/invoice-ocr") throw Error("\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0635\u0648\u0631 \u062A\u062D\u062A\u0627\u062C \u062E\u0627\u062F\u0645\u064B\u0627. \u064A\u0645\u0643\u0646\u0643 \u0625\u062F\u062E\u0627\u0644 \u0646\u0635 \u0627\u0644\u0641\u0627\u062A\u0648\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u0633\u0648\u062F\u0629.");
          if (route === "/api/ask") return insights.answer(d.question, d.branch_id || null) || lookup(d.question, ops.state(d.branch_id || null)) || educational(d.question, d.previous) || answer(d.question, ops.state(d.branch_id || null)) || { reply: null };
          if (route === "/api/plan") return orchestrator.plan(d.question, ops.state(d.branch_id || null));
          if (route === "/api/execute") {
            const p = orchestrator.plan(d.question, ops.state(d.branch_id || null));
            if (JSON.stringify(p) !== JSON.stringify(d.preview)) throw Error("\u062A\u063A\u064A\u0631\u062A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A. \u0631\u0627\u062C\u0639 \u0627\u0644\u0637\u0644\u0628 \u0645\u0646 \u062C\u062F\u064A\u062F.");
            orchestrator.execute(p, ops);
            if (p.kind !== "review") ops.scan();
            return { ok: true };
          }
          if (route === "/api/safety-check") {
            const rows = ops.stock(d.branch_id ? Number(d.branch_id) : null).filter((p) => (d.product_ids || []).map(Number).includes(p.id));
            const unique = [...new Map(rows.map((p) => [p.id, p])).values()];
            const c = d.customer_id ? db.prepare("SELECT allergies FROM customers WHERE id=?").get(Number(d.customer_id)) : null;
            return checkBasketSafety(unique, String(d.allergies || "") + " " + String(c?.allergies || ""));
          }
          const actions = {
            "/api/cost": () => ops.setCost(d),
            "/api/medication": () => ops.setMedication(d),
            "/api/review": () => runtime.review(ops),
            "/api/branch": () => ops.addBranch(d.name),
            "/api/branch-update": () => ops.updateBranch(d),
            "/api/product": () => ops.addProduct(d),
            "/api/product-update": () => ops.updateProduct(d),
            "/api/batch": () => ops.addBatch(d),
            "/api/transfer": () => ops.transfer(d),
            "/api/count": () => ops.count(d),
            "/api/order": () => ops.order(d),
            "/api/receive": () => ops.receive(d.id, d),
            "/api/supplier": () => ops.addSupplier(d),
            "/api/supplier-update": () => ops.updateSupplier(d),
            "/api/invoice": () => ops.addInvoice(d),
            "/api/settle": () => ops.settle(d),
            "/api/barcode": () => ops.setBarcode(d),
            "/api/names": () => ops.setProductNames(d),
            "/api/checkout": () => ops.checkout(d),
            "/api/sale": () => ops.sale(d),
            "/api/return": () => ops.returnSale(d.id),
            "/api/decision": () => ops.decide(d.id, d.decision),
            "/api/shift-open": () => ops.openShift(d),
            "/api/shift-close": () => ops.closeShift(d),
            "/api/customer": () => ops.addCustomer(d),
            "/api/customer-update": () => ops.updateCustomer(d)
          };
          if (method !== "POST" || !actions[route]) throw Error("\u0627\u0644\u0639\u0645\u0644\u064A\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629");
          const result = actions[route]();
          const skip = ["/api/review", "/api/supplier", "/api/supplier-update", "/api/invoice", "/api/settle", "/api/barcode", "/api/branch-update", "/api/product-update", "/api/names", "/api/cost", "/api/medication", "/api/shift-open", "/api/shift-close", "/api/customer", "/api/customer-update"];
          if (!skip.includes(route)) ops.scan();
          return { ok: true, result };
        }
        return { dispatch };
      }
      module.exports = { createDemo };
    }
  });

  // src/browser.cjs
  var require_browser = __commonJS({
    "src/browser.cjs"() {
      var { createDemo } = require_demo_core();
      var nativeFetch = window.fetch.bind(window);
      var db;
      var core;
      var revision = -1;
      var storage;
      var queue = Promise.resolve();
      var databaseName = "pharmacy-workspace-demo-v1";
      function openStorage() {
        return new Promise((resolve, reject) => {
          const r = indexedDB.open(databaseName, 1);
          r.onupgradeneeded = () => r.result.createObjectStore("db");
          r.onsuccess = () => resolve(r.result);
          r.onerror = () => reject(r.error);
        });
      }
      function readStore() {
        return new Promise((resolve, reject) => {
          const r = storage.transaction("db", "readonly").objectStore("db").get("main");
          r.onsuccess = () => resolve(r.result);
          r.onerror = () => reject(r.error);
        });
      }
      function writeStore(value) {
        return new Promise((resolve, reject) => {
          const t = storage.transaction("db", "readwrite");
          t.objectStore("db").put(value, "main");
          t.oncomplete = resolve;
          t.onerror = () => reject(t.error);
        });
      }
      var ready = (async () => {
        const SQL = await window.initSqlJs({ locateFile: () => new URL("sql-wasm.wasm", location.href).href });
        let saved;
        try {
          storage = await openStorage();
          saved = await readStore();
        } catch (e) {
          storage = null;
          console.warn("Demo storage unavailable", e);
        }
        db = saved ? new SQL.Database(saved.bytes) : new SQL.Database();
        revision = saved?.rev ?? 0;
        core = createDemo(db);
        if (storage && !saved) await writeStore({ bytes: db.export(), rev: revision });
        return SQL;
      })();
      function response(data, status = 200, type = "application/json") {
        return new Response(type === "application/json" ? JSON.stringify(data) : data, { status, headers: { "Content-Type": type } });
      }
      async function handle(input, init = {}) {
        const url = new URL(typeof input === "string" ? input : input.url, location.href);
        const method = (init.method || typeof input !== "string" && input.method || "GET").toUpperCase();
        const SQL = await ready;
        if (storage) {
          const saved = await readStore();
          if (saved && saved.rev !== revision) {
            db.close();
            db = new SQL.Database(saved.bytes);
            revision = saved.rev;
            core = createDemo(db);
          }
        }
        let body = {};
        try {
          if (init.body) body = JSON.parse(init.body);
        } catch {
          return response({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629" }, 400);
        }
        let user = null;
        try {
          user = JSON.parse(sessionStorage.getItem("pharmacy-demo-user"));
        } catch {
        }
        try {
          const result = core.dispatch(method, url, body, user);
          if (url.pathname === "/api/login") sessionStorage.setItem("pharmacy-demo-user", JSON.stringify(result.user));
          if (url.pathname === "/api/logout") sessionStorage.removeItem("pharmacy-demo-user");
          if (method === "POST" && !["/api/login", "/api/logout", "/api/ask", "/api/plan", "/api/safety-check", "/api/invoice-draft"].includes(url.pathname)) {
            revision++;
            if (storage) await writeStore({ bytes: db.export(), rev: revision });
          }
          if (url.pathname === "/api/export") return response(result, 200, "text/csv; charset=utf-8");
          return response(result);
        } catch (e) {
          return response({ error: e.message }, e.message === "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0623\u0648\u0644\u064B\u0627" ? 401 : 400);
        }
      }
      window.fetch = (input, init) => {
        const url = new URL(typeof input === "string" ? input : input.url, location.href);
        if (url.origin !== location.origin || !url.pathname.startsWith("/api/")) return nativeFetch(input, init);
        const run = () => handle(input, init).catch((e) => response({ error: e.message }, 500));
        if (navigator.locks) return navigator.locks.request("pharmacy-demo-db", run);
        const result = queue.then(run, run);
        queue = result.then(() => {
        }, () => {
        });
        return result;
      };
      document.addEventListener("click", async (e) => {
        const a = e.target.closest("a[href]");
        if (!a) return;
        const u = new URL(a.href, location.href);
        if (u.origin !== location.origin || !["/api/export", "/api/backup"].includes(u.pathname)) return;
        e.preventDefault();
        const r = await window.fetch(u.href);
        if (!r.ok) return;
        const object = URL.createObjectURL(await r.blob());
        const link = document.createElement("a");
        link.href = object;
        link.download = u.pathname.endsWith("export") ? "pharmacy-demo.csv" : "pharmacy-demo.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(object), 1e3);
      });
    }
  });
  require_browser();
})();

