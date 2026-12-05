// A project's images as a list. Older projects have only "coverImage" and no "images".
export default function projectImages(project) {
  if (project?.images?.length) return project.images;
  return project?.coverImage?.url ? [project.coverImage] : [];
}
