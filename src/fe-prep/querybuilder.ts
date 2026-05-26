interface User {
  id: number;
  name: string;
}

interface Post {
  id: number;
  userId: number;
  title: string;
}

interface Predicate<L, R> {
  (left: L, right: R): boolean;
}

const predicate: Predicate<User, Post> = (u, p) => u.id === p.userId;

interface Projection<T, R> {
  (value: T): R;
}

interface UserPostRow {
  users: User;
  posts: Post | null;
}

const projection: Projection<
  UserPostRow,
  { userName: string; postTitle: string | null }
> = (row) => ({
  userName: row.users.name,
  postTitle: row.posts?.title ?? null,
});

class QueryBuilder<L, R> {
  private data: Array<Record<string, L | R>>;

  constructor() {
    this.data = [];
  }

  from(table: string, data: Array<L>): QueryBuilder<L, R> {
    this.data = data.map((item) => ({
      [table]: item,
    }));
    return this;
  }

  leftJoin(
    table: string,
    data: Array<R>,
    predicate: Predicate<L, R>,
  ): QueryBuilder<L, R> {
    this.data = this.data.map((item) => {
      return {
        ...item,
        [table]:
          data.find((d) => predicate(Object.values(item)[0] as L, d)) || null,
      };
    });
    return this;
  }

  execute(): Array<Record<string, L | R>> {
    return this.data;
  }

  innerJoin(
    table: string,
    data: Array<R>,
    predicate: Predicate<L, R>,
  ): QueryBuilder<L, R> {
    this.data = this.data
      .filter((item) => {
        return data.some((d) => predicate(Object.values(item)[0] as L, d));
      })
      .map((item) => {
        return {
          ...item,
          [table]:
            data.find((d) => predicate(Object.values(item)[0] as L, d)) || null,
        };
      });
    return this;
  }

  select(
    projection: Projection<Record<string, L | R>, any>,
  ): QueryBuilder<L, R> {
    this.data = this.data.map((item) => {
      return projection(item);
    });
    return this;
  }
}

const users: Array<User> = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" },
];

const posts: Array<Post> = [{ id: 1, userId: 1, title: "Hello" }];

const result = new QueryBuilder<User, Post>()
  .from("users", users)
  .innerJoin("posts", posts, predicate)
  .select(projection as any)
  .execute();

console.log(result);
