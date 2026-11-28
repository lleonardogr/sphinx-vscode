int n = int.Parse(Console.ReadLine());
var grades = Enumerable.Range(0, n)
    .Select(_ => Console.ReadLine().Trim().Split(' '))
    .Select(p => new Grade(p[0], p[1], int.Parse(p[2])))
    .ToList();
var byCourse = grades.GroupBy(g => g.Course).OrderBy(g => g.Key, StringComparer.Ordinal).ToList();
var averages = grades.GroupBy(g => g.Student)
    .Select(g => (Student: g.Key, Average: g.Average(x => (decimal)x.Score)))
    .ToList();
Console.WriteLine($"Students: {averages.Count}, courses: {byCourse.Count}");
Console.WriteLine(string.Join("\n", byCourse.Select(course =>
{
    Grade best = course.OrderByDescending(g => g.Score).ThenBy(g => g.Student, StringComparer.Ordinal).First();
    return $"{course.Key}: average {course.Average(g => (decimal)g.Score):F1}, best {best.Student} ({best.Score})";
})));
var top = averages.OrderByDescending(a => a.Average).ThenBy(a => a.Student, StringComparer.Ordinal).First();
Console.WriteLine($"Top student: {top.Student} (average {top.Average:F1})");
var below = grades.Where(g => g.Score < 60)
    .OrderBy(g => g.Student, StringComparer.Ordinal)
    .ThenBy(g => g.Course, StringComparer.Ordinal)
    .Select(g => $"{g.Student} ({g.Course} {g.Score})")
    .ToList();
Console.WriteLine("Below 60: " + (below.Count == 0 ? "none" : string.Join(", ", below)));

record Grade(string Student, string Course, int Score);
