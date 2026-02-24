/**
 * Result Pattern - Functional error handling
 * Inspirado en Rust's Result<T, E> y Railway Oriented Programming
 */

export class Result<T> {
  private constructor(
    private readonly _isSuccess: boolean,
    private readonly _error?: string,
    private readonly _value?: T,
  ) {
    Object.freeze(this)
  }

  public get isSuccess(): boolean {
    return this._isSuccess
  }

  public get isFailure(): boolean {
    return !this._isSuccess
  }

  public get error(): string {
    if (this._isSuccess) {
      throw new Error('Cannot get error from a successful result')
    }
    return this._error!
  }

  public get value(): T {
    if (!this._isSuccess) {
      throw new Error(`Cannot get value from a failed result: ${this._error}`)
    }
    return this._value!
  }

  public static ok<U>(value: U): Result<U> {
    return new Result<U>(true, undefined, value)
  }

  public static fail<U>(error: string): Result<U> {
    return new Result<U>(false, error, undefined)
  }

  public static combine<U>(results: Result<U>[]): Result<U[]> {
    const failures = results.filter((r) => r.isFailure)
    if (failures.length > 0) {
      return Result.fail(failures.map((f) => f.error).join(', '))
    }
    return Result.ok(results.map((r) => r.value))
  }

  public map<U>(fn: (value: T) => U): Result<U> {
    if (this.isFailure) {
      return Result.fail(this._error!)
    }
    return Result.ok(fn(this._value!))
  }

  public flatMap<U>(fn: (value: T) => Result<U>): Result<U> {
    if (this.isFailure) {
      return Result.fail(this._error!)
    }
    return fn(this._value!)
  }

  public getOrElse(defaultValue: T): T {
    return this._isSuccess ? this._value! : defaultValue
  }

  public getOrThrow(): T {
    if (this.isFailure) {
      throw new Error(this._error)
    }
    return this._value!
  }
}
