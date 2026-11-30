from pathlib import Path
import base64


def main() -> None:
    root = Path(__file__).resolve().parent
    html = (root / "index.html").read_text(encoding="utf-8")
    css = (root / "styles.css").read_text(encoding="utf-8")
    trip_js = (root / "data" / "trip-data.js").read_text(encoding="utf-8")
    qr_js = (root / "vendor" / "qrcode.js").read_text(encoding="utf-8")
    app_js = (root / "app.js").read_text(encoding="utf-8")
    icon_svg = (root / "icons" / "icon.svg").read_text(encoding="utf-8")

    icon_b64 = base64.b64encode(icon_svg.encode("utf-8")).decode("ascii")
    icon_data_uri = f"data:image/svg+xml;base64,{icon_b64}"

    # Prevent accidental premature closing tags inside inline style/script blocks
    safe_css = css.replace("</style>", "<\\/style>")
    safe_trip_js = trip_js.replace("</script>", "<\\/script>")
    safe_qr_js = qr_js.replace("</script>", "<\\/script>")
    safe_app_js = app_js.replace("</script>", "<\\/script>")

    out = html
    out = out.replace('href="./icons/icon.svg"', f'href="{icon_data_uri}"')
    out = out.replace('  <link rel="manifest" href="./manifest.webmanifest" />\n', "")
    out = out.replace(
        '  <link rel="stylesheet" href="./styles.css" />',
        f"  <style>\n{safe_css}\n  </style>",
    )
    out = out.replace(
        '  <script src="./data/trip-data.js"></script>\n'
        '  <script src="./vendor/qrcode.js"></script>\n'
        '  <script src="./app.js"></script>',
        f"  <script>\n{safe_trip_js}\n  </script>\n"
        f"  <script>\n{safe_qr_js}\n  </script>\n"
        f"  <script>\n{safe_app_js}\n  </script>",
    )

    target = root / "travel-assistant-offline.html"
    target.write_text(out, encoding="utf-8")
    print(f"Generated {target.name} ({target.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
