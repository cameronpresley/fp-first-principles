public static class FuncExtensions
{
  public static Func<A, C> Compose<A, B, C>(this Func<A, B> f, Func<B, C> g)
  {
    return (A a) => g(f(a));
  }
}