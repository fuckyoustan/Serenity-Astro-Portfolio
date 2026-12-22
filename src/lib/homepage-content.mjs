const dateValue = (value) =>
  value instanceof Date ? value.valueOf() : new Date(value).valueOf();

export function selectHomepageProjects(projects, limit = 4) {
  return [...projects]
    .sort((a, b) => {
      const aDate = a.data.endDate ?? a.data.startDate;
      const bDate = b.data.endDate ?? b.data.startDate;
      return dateValue(bDate) - dateValue(aDate);
    })
    .slice(0, limit);
}

export function selectHomepagePosts(posts, limit = 2) {
  return [...posts]
    .sort((a, b) => dateValue(b.data.publishDate) - dateValue(a.data.publishDate))
    .slice(0, limit);
}
