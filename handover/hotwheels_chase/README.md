# Hot Wheels chase cars and Fast & Furious titles (27 Dec 2026)

- marks.csv: "is" = the row is the chase car itself (class "chase" in hwa); "exists" = a chase was made under the same number, or the row is the normal version of a chase (chase = 1). Source: notes column of the Hot Wheels wiki dump. Applied with builder/apply_chase_marks.py.
- titles.csv: series and year added to 401 titles, all chase cars or Fast & Furious cars. Applied with builder/apply_title_fixes.py.
- Left alone: HW08-M6957 (one number, three different cars) and HW24-JFJ03 (the wiki gives two series).
- Undo: revert the commit. No code, picture or database row changed.
