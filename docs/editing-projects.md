# Editing projects

Edit `app/data/projects.json` to add or update projects. Each object in the array is a project. Copy this example, change its values, and separate it from the other objects with a comma:

```json
{
  "id": "my-project",
  "name": "My Project",
  "year": 2026,
  "category": "Tools",
  "description": "One short sentence about the project.",
  "tech": ["React", "TypeScript"],
  "github": "https://github.com/example/my-project",
  "website": null,
  "image": "/project-media/my-project.webp"
}
```

- Use a unique lowercase `id` with hyphens. It opens at `/projects?project=my-project`; changing it also changes the address.
- Choose a category: `AI & automation`, `Games & events`, `Tools`, or `Data & ML`. Use `null` for an unknown year or link, and `[]` when there are no technologies to list.
- The short description is enough. `detail` and `status` are optional; older projects don't need a reflection.
- `image` is optional. Put the file in `public/project-media/` and use its path beginning with `/project-media/`. It appears in the archive preview. Existing previews still work without this field.
- Optional `extraLinks` can add links: `"extraLinks": [{ "label": "Demo video", "href": "https://example.com" }]`.
- The archive follows the order in the JSON file. On the projects-page bookshelf, `featuredOrder` (a number, with smaller numbers first) helps choose the first 16 books; some award projects are also included. The homepage bookshelf has a separate list in `app/components/project-showcase.tsx`.
- Two existing projects are deliberately hidden by ID in `app/lib/project-archive.ts`; editing their JSON alone will not make them public.

Save the file as valid JSON: use double quotes, no comments, and no trailing comma after the last item. Refresh the local site to check your changes; deployed sites need a new build.
