#!/usr/bin/env python3
"""
Generates public/downloads/growthcred-sa-quotation-template.xlsx
using only Python's standard library (valid OOXML .xlsx with live formulas,
ZAR currency formatting, clean print layout, and 3 worksheets):
  1. Blank SA Quotation  — ready-to-edit SA quotation with live VAT formulas
  2. Worked PPE Example  — illustrative South African PPE & uniform quote
  3. Quote Time Tracker  — before/after turnaround scorecard with human-approval log
"""
from pathlib import Path
import zipfile
from xml.sax.saxutils import escape

OUT = Path(__file__).resolve().parent.parent / "public" / "downloads" / "growthcred-sa-quotation-template.xlsx"


def col_letter(idx: int) -> str:
    res = ""
    while idx > 0:
        idx, rem = divmod(idx - 1, 26)
        res = chr(65 + rem) + res
    return res


def cell_xml(r: int, c: int, val, style: int = 0) -> str:
    ref = f"{col_letter(c)}{r}"
    s_attr = f' s="{style}"' if style else ""
    if val is None or val == "":
        return f'<c r="{ref}"{s_attr}/>'
    if isinstance(val, str) and val.startswith("="):
        return f'<c r="{ref}"{s_attr}><f>{escape(val[1:])}</f></c>'
    if isinstance(val, (int, float)):
        return f'<c r="{ref}"{s_attr}><v>{val}</v></c>'
    return f'<c r="{ref}" t="inlineStr"{s_attr}><is><t xml:space="preserve">{escape(str(val))}</t></is></c>'


def build_sheet_xml(rows: list[list[tuple]], col_widths: list[float], merges: list[str] | None = None) -> str:
    cols_xml = "".join(
        f'<col min="{i}" max="{i}" width="{w}" customWidth="1"/>'
        for i, w in enumerate(col_widths, start=1)
    )
    sheet_data = []
    for r_idx, row in enumerate(rows, start=1):
        cells = []
        for c_idx, item in enumerate(row, start=1):
            if isinstance(item, tuple):
                val, style = item
            else:
                val, style = item, 0
            if val is not None or style:
                cells.append(cell_xml(r_idx, c_idx, val, style))
        if cells:
            ht = ' ht="24" customHeight="1"' if r_idx == 1 else (' ht="20" customHeight="1"' if r_idx in (13,) else "")
            sheet_data.append(f'<row r="{r_idx}"{ht}>' + "".join(cells) + "</row>")
    merge_xml = ""
    if merges:
        merge_xml = f'<mergeCells count="{len(merges)}">' + "".join(
            f'<mergeCell ref="{m}"/>' for m in merges
        ) + "</mergeCells>"
    return (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<sheetViews><sheetView workbookViewId="0"/></sheetViews>'
        '<sheetFormatPr defaultRowHeight="18"/>'
        f"<cols>{cols_xml}</cols>"
        f'<sheetData>{"".join(sheet_data)}</sheetData>'
        f"{merge_xml}"
        '<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>'
        "</worksheet>"
    )


# Style indices (see styles_xml below):
# 0: default
# 1: Title banner (Midnight fill, Cream bold 14pt)
# 2: Subtitle / note (Gold-tint fill, Midnight italic 10pt)
# 3: Section label (Bold 10pt, Midnight)
# 4: Table header (Midnight fill, Cream bold 10pt, centered/left)
# 5: Table text bordered
# 6: Table integer bordered
# 7: Table ZAR currency bordered ("R "#,##0.00)
# 8: Total label (bold, right-aligned)
# 9: Total ZAR highlight (Gold fill, Midnight bold, "R "#,##0.00)
# 10: Subtle input cell (soft cream fill, bordered)
# 11: Percentage cell (0%)

STYLES_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="2">
    <numFmt numFmtId="164" formatCode="&quot;R &quot;#,##0.00"/>
    <numFmt numFmtId="165" formatCode="0%"/>
  </numFmts>
  <fonts count="6">
    <font><sz val="10"/><color rgb="FF1A1A24"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FFE8E0D0"/><name val="Calibri"/></font>
    <font><i/><sz val="10"/><color rgb="FF1A1A24"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF1A1A24"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFE8E0D0"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF1A1A24"/><name val="Calibri"/></font>
  </fonts>
  <fills count="6">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1A1A24"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF3E7C9"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFAF8F3"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDAB963"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFD8D2C5"/></left>
      <right style="thin"><color rgb="FFD8D2C5"/></right>
      <top style="thin"><color rgb="FFD8D2C5"/></top>
      <bottom style="thin"><color rgb="FFD8D2C5"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="12">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" horizontal="left"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" horizontal="left" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
    <xf numFmtId="0" fontId="4" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="left"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
    <xf numFmtId="1" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
    <xf numFmtId="164" fontId="5" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
    <xf numFmtId="0" fontId="0" fillId="4" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>
    <xf numFmtId="165" fontId="3" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
  </cellXfs>
</styleSheet>"""


def make_quote_sheet(worked_ppe: bool) -> tuple[str, list[str]]:
    if worked_ppe:
        banner = "QUOTATION — WORKED PPE & UNIFORM SAMPLE (SOUTH AFRICA)"
        note = "ILLUSTRATIVE SAMPLE ONLY: Replace every company detail and unit price with your own approved price list before sending."
        seller = ("Apex Industrial Safety (Sample Pty Ltd)", "2020/000000/07", "4000000000", "Johannesburg, Gauteng", "quotes@example.co.za")
        buyer = ("Highveld Site Security (Sample)", "Operations Manager", "ops@example.co.za", "011 000 0000", "Johannesburg South Depot")
        qmeta = ("Q-2026-0142", "2026-12-04", "14 days", "7–10 working days from deposit & artwork sign-off", "50% deposit, balance on delivery")
        items = [
            (1, "SABS Reflective Hi-Vis Safety Vest (Lime, Class 2, Sizes M–2XL)", "Each", 60, 85.00),
            (2, "D59 Flame-Retardant Two-Piece Conti Suit (Navy, Sizes 34–46)", "Set", 40, 465.00),
            (3, "SABS Steel-Toe Chelsea Safety Boots (Black Leather, Sizes 6–12)", "Pair", 40, 520.00),
            (4, "Industrial Hard Hat with 4-Point Chin Strap (White / Yellow)", "Each", 40, 95.00),
            (5, "Left-Chest Embroidered Company Logo (Digitising + 40 Garments)", "Batch", 1, 1450.00),
            (6, "Courier Delivery & Site Drop-Off (Gauteng Metro)", "Trip", 1, 650.00),
            (7, "", "Each", 0, 0.0),
            (8, "", "Each", 0, 0.0),
        ]
    else:
        banner = "QUOTATION — SOUTH AFRICA (EDITABLE TEMPLATE)"
        note = "Free template from GrowthCred (growthcred.co.za). Edit the shaded fields; line totals, 15% SA VAT and grand total calculate automatically."
        seller = ("Your Company (Pty) Ltd", "2026/000000/07", "4000000000 (or N/A)", "Johannesburg, South Africa", "quotes@yourcompany.co.za")
        buyer = ("Client Company Name", "Contact Person", "client@company.co.za", "+27 ...", "Delivery / Site Address")
        qmeta = ("Q-2026-0001", "2026-12-04", "14 days", "Confirm lead time before sending", "50% deposit, balance on delivery")
        items = [
            (1, "Product or service line 1 — include spec, size or scope", "Each", 1, 0.0),
            (2, "Product or service line 2", "Each", 0, 0.0),
            (3, "Product or service line 3", "Each", 0, 0.0),
            (4, "Product or service line 4", "Each", 0, 0.0),
            (5, "Product or service line 5", "Each", 0, 0.0),
            (6, "Delivery / setup / branding (if applicable)", "Trip", 0, 0.0),
            (7, "", "Each", 0, 0.0),
            (8, "", "Each", 0, 0.0),
        ]

    rows = [
        [(banner, 1), (None, 1), (None, 1), (None, 1), (None, 1), (None, 1)],
        [(note, 2), (None, 2), (None, 2), (None, 2), (None, 2), (None, 2)],
        [],
        [("FROM (SUPPLIER)", 3), None, None, ("QUOTE DETAILS", 3), None, None],
        [("Company", 3), (seller[0], 10), None, ("Quote #", 3), (qmeta[0], 10), None],
        [("CIPC Reg No.", 3), (seller[1], 10), None, ("Quote Date", 3), (qmeta[1], 10), None],
        [("VAT Number", 3), (seller[2], 10), None, ("Valid For", 3), (qmeta[2], 10), None],
        [("Location / Email", 3), (f"{seller[3]} | {seller[4]}", 10), None, ("Lead Time", 3), (qmeta[3], 10), None],
        [],
        [("QUOTED TO (CLIENT)", 3), None, None, ("PAYMENT & DELIVERY", 3), None, None],
        [("Client Company", 3), (buyer[0], 10), None, ("Terms", 3), (qmeta[4], 10), None],
        [("Contact / Phone", 3), (f"{buyer[1]} ({buyer[3]})", 10), None, ("Delivery Site", 3), (buyer[4], 10), None],
        [("#", 4), ("Item & Description", 4), ("Unit", 4), ("Qty", 4), ("Unit Price (ZAR)", 4), ("Line Total (ZAR)", 4)],
    ]
    start_row = 14
    for idx, (num, desc, unit, qty, price) in enumerate(items):
        r = start_row + idx
        rows.append([
            (num, 6),
            (desc, 5),
            (unit, 5),
            (qty, 6),
            (price, 7),
            (f"=D{r}*E{r}", 7),
        ])
    end_row = start_row + len(items) - 1  # 21
    sub_row = end_row + 2  # 23
    vat_row = sub_row + 1  # 24
    tot_row = vat_row + 1  # 25
    rows.append([])
    rows.append([None, None, None, ("VAT Rate (set 0% if non-VAT)", 3), (0.15, 11), (None, 0)])
    # Wait — place Subtotal cleanly on sub_row:
    rows[-1] = [None, None, ("VAT Rate (0% if non-VAT)", 8), (0.15, 11), ("Subtotal (Excl. VAT)", 8), (f"=SUM(F{start_row}:F{end_row})", 7)]
    rows.append([None, None, None, None, ("VAT Amount", 8), (f"=F{sub_row}*D{sub_row}", 7)])
    rows.append([None, None, None, None, ("TOTAL DUE (ZAR)", 8), (f"=F{sub_row}+F{vat_row}", 9)])
    rows.append([])
    rows.append([("BANKING DETAILS & TERMS", 3), None, None, ("ACCEPTANCE", 3), None, None])
    rows.append([("Account Name", 3), (seller[0], 10), None, ("Approved By", 3), ("", 10), None])
    rows.append([("Bank & Branch", 3), ("Your Bank | Branch Code", 10), None, ("PO Number", 3), ("", 10), None])
    rows.append([("Account Number", 3), ("000 000 0000", 10), None, ("Signature & Date", 3), ("", 10), None])
    rows.append([("Reference", 3), (f"Use Quote # ({qmeta[0]})", 10), None, ("Source", 3), ("growthcred.co.za/tools/quotation-template-south-africa", 5), None])

    merges = ["A1:F1", "A2:F2", "B5:C5", "B6:C6", "B7:C7", "B8:C8", "E5:F5", "E6:F6", "E7:F7", "E8:F8", "B11:C11", "B12:C12", "E11:F11", "E12:F12", "B28:C28", "B29:C29", "B30:C30", "B31:C31", "E28:F28", "E29:F29", "E30:F30", "E31:F31"]
    xml = build_sheet_xml(rows, [6, 44, 10, 10, 18, 20], merges)
    return xml, merges


def make_tracker_sheet() -> str:
    rows = [
        [("QUOTING WORKFLOW BASELINE TRACKER (BEFORE vs AFTER)", 1), (None, 1), (None, 1), (None, 1), (None, 1), (None, 1), (None, 1)],
        [("Log 10–20 real quotes before changing anything, then log the next 10–20 after. Keep human approval on every price and send.", 2), (None, 2), (None, 2), (None, 2), (None, 2), (None, 2), (None, 2)],
        [],
        [("SUMMARY (AUTO-CALCULATED)", 3), ("Quotes Logged", 3), ("Avg Turnaround (min)", 3), ("Human Approval Rate", 3), None, None, None],
        [("Before (Manual)", 8), ('=COUNTIF(C9:C38,"Before")', 6), ('=IF(B5>0,AVERAGEIF(C9:C38,"Before",F9:F38),0)', 6), ('=IF(B5>0,COUNTIFS(C9:C38,"Before",G9:G38,"Yes")/B5,0)', 11), None, None, None],
        [("After (Assisted)", 8), ('=COUNTIF(C9:C38,"After")', 6), ('=IF(B6>0,AVERAGEIF(C9:C38,"After",F9:F38),0)', 6), ('=IF(B6>0,COUNTIFS(C9:C38,"After",G9:G38,"Yes")/B6,0)', 11), None, None, None],
        [],
        [("Quote #", 4), ("Date", 4), ("Phase (Before/After)", 4), ("Product Line", 4), ("Draft Minutes", 4), ("Total Turnaround (min)", 4), ("Human Approved? (Yes/No)", 4)],
    ]
    # 30 blank log rows (9 to 38)
    for i in range(1, 31):
        rows.append([
            (f"Q-{i:03d}" if i <= 2 else "", 10),
            ("", 10),
            ("Before" if i == 1 else ("After" if i == 2 else ""), 10),
            ("", 10),
            (None, 6),
            (None, 6),
            ("Yes" if i <= 2 else "", 10),
        ])
    return build_sheet_xml(rows, [14, 14, 20, 26, 16, 22, 24], ["A1:G1", "A2:G2"])


def build_workbook():
    sheet1_xml, _ = make_quote_sheet(worked_ppe=False)
    sheet2_xml, _ = make_quote_sheet(worked_ppe=True)
    sheet3_xml = make_tracker_sheet()

    content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>"""

    root_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>"""

    workbook_xml = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Blank SA Quotation" sheetId="1" r:id="rId1"/>
    <sheet name="Worked PPE Example" sheetId="2" r:id="rId2"/>
    <sheet name="Quote Time Tracker" sheetId="3" r:id="rId3"/>
  </sheets>
</workbook>"""

    wb_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>"""

    OUT.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(OUT, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", content_types)
        zf.writestr("_rels/.rels", root_rels)
        zf.writestr("xl/workbook.xml", workbook_xml)
        zf.writestr("xl/_rels/workbook.xml.rels", wb_rels)
        zf.writestr("xl/styles.xml", STYLES_XML)
        zf.writestr("xl/worksheets/sheet1.xml", sheet1_xml)
        zf.writestr("xl/worksheets/sheet2.xml", sheet2_xml)
        zf.writestr("xl/worksheets/sheet3.xml", sheet3_xml)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build_workbook()
