# Oluwatosin Afolabi

Personal portfolio built with Remix, React, Blender and Three.js.

Use Node 22 and run `npm ci --legacy-peer-deps`, followed by `npm run dev`. The development server runs at http://localhost:7777. Run `npm run build` to generate the Cloudflare Pages build. The contact action uses Amazon SES and the variables listed in .dev.vars.example.

## Content

Edit app/work.js to update the featured projects and archive. Screens in app/routes/home/home.jsx follow the featured order. The Asphallea and Synthos previews use local WebP exports from the product designs.

## Models

The editable files are design/phase.blend and design/laptop.blend. Export GLBs to public/models, retaining the Phase, Lid and Display object names and the UV maps. The procedural source is design/models.py. Running it with Blender replaces both editable files and GLBs, so save any manual work separately first. The Three.js scene loads only near the viewport and keeps an image fallback.

## License

See LICENSE for the MIT terms for the code. The DM Sans license is in public/fonts.
