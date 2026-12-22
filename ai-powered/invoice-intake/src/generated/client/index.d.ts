
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model IntakeFile
 * 
 */
export type IntakeFile = $Result.DefaultSelection<Prisma.$IntakeFilePayload>
/**
 * Model IntakeInvoice
 * 
 */
export type IntakeInvoice = $Result.DefaultSelection<Prisma.$IntakeInvoicePayload>
/**
 * Model IntakeExportBatch
 * 
 */
export type IntakeExportBatch = $Result.DefaultSelection<Prisma.$IntakeExportBatchPayload>
/**
 * Model IntakeInvoiceExport
 * 
 */
export type IntakeInvoiceExport = $Result.DefaultSelection<Prisma.$IntakeInvoiceExportPayload>
/**
 * Model IntakeAuditLog
 * 
 */
export type IntakeAuditLog = $Result.DefaultSelection<Prisma.$IntakeAuditLogPayload>
/**
 * Model IntakeSetting
 * 
 */
export type IntakeSetting = $Result.DefaultSelection<Prisma.$IntakeSettingPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more IntakeFiles
 * const intakeFiles = await prisma.intakeFile.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more IntakeFiles
   * const intakeFiles = await prisma.intakeFile.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.intakeFile`: Exposes CRUD operations for the **IntakeFile** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more IntakeFiles
    * const intakeFiles = await prisma.intakeFile.findMany()
    * ```
    */
  get intakeFile(): Prisma.IntakeFileDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.intakeInvoice`: Exposes CRUD operations for the **IntakeInvoice** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more IntakeInvoices
    * const intakeInvoices = await prisma.intakeInvoice.findMany()
    * ```
    */
  get intakeInvoice(): Prisma.IntakeInvoiceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.intakeExportBatch`: Exposes CRUD operations for the **IntakeExportBatch** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more IntakeExportBatches
    * const intakeExportBatches = await prisma.intakeExportBatch.findMany()
    * ```
    */
  get intakeExportBatch(): Prisma.IntakeExportBatchDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.intakeInvoiceExport`: Exposes CRUD operations for the **IntakeInvoiceExport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more IntakeInvoiceExports
    * const intakeInvoiceExports = await prisma.intakeInvoiceExport.findMany()
    * ```
    */
  get intakeInvoiceExport(): Prisma.IntakeInvoiceExportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.intakeAuditLog`: Exposes CRUD operations for the **IntakeAuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more IntakeAuditLogs
    * const intakeAuditLogs = await prisma.intakeAuditLog.findMany()
    * ```
    */
  get intakeAuditLog(): Prisma.IntakeAuditLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.intakeSetting`: Exposes CRUD operations for the **IntakeSetting** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more IntakeSettings
    * const intakeSettings = await prisma.intakeSetting.findMany()
    * ```
    */
  get intakeSetting(): Prisma.IntakeSettingDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    IntakeFile: 'IntakeFile',
    IntakeInvoice: 'IntakeInvoice',
    IntakeExportBatch: 'IntakeExportBatch',
    IntakeInvoiceExport: 'IntakeInvoiceExport',
    IntakeAuditLog: 'IntakeAuditLog',
    IntakeSetting: 'IntakeSetting'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "intakeFile" | "intakeInvoice" | "intakeExportBatch" | "intakeInvoiceExport" | "intakeAuditLog" | "intakeSetting"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      IntakeFile: {
        payload: Prisma.$IntakeFilePayload<ExtArgs>
        fields: Prisma.IntakeFileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IntakeFileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IntakeFileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload>
          }
          findFirst: {
            args: Prisma.IntakeFileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IntakeFileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload>
          }
          findMany: {
            args: Prisma.IntakeFileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload>[]
          }
          create: {
            args: Prisma.IntakeFileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload>
          }
          createMany: {
            args: Prisma.IntakeFileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IntakeFileCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload>[]
          }
          delete: {
            args: Prisma.IntakeFileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload>
          }
          update: {
            args: Prisma.IntakeFileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload>
          }
          deleteMany: {
            args: Prisma.IntakeFileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IntakeFileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IntakeFileUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload>[]
          }
          upsert: {
            args: Prisma.IntakeFileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeFilePayload>
          }
          aggregate: {
            args: Prisma.IntakeFileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIntakeFile>
          }
          groupBy: {
            args: Prisma.IntakeFileGroupByArgs<ExtArgs>
            result: $Utils.Optional<IntakeFileGroupByOutputType>[]
          }
          count: {
            args: Prisma.IntakeFileCountArgs<ExtArgs>
            result: $Utils.Optional<IntakeFileCountAggregateOutputType> | number
          }
        }
      }
      IntakeInvoice: {
        payload: Prisma.$IntakeInvoicePayload<ExtArgs>
        fields: Prisma.IntakeInvoiceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IntakeInvoiceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IntakeInvoiceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload>
          }
          findFirst: {
            args: Prisma.IntakeInvoiceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IntakeInvoiceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload>
          }
          findMany: {
            args: Prisma.IntakeInvoiceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload>[]
          }
          create: {
            args: Prisma.IntakeInvoiceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload>
          }
          createMany: {
            args: Prisma.IntakeInvoiceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IntakeInvoiceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload>[]
          }
          delete: {
            args: Prisma.IntakeInvoiceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload>
          }
          update: {
            args: Prisma.IntakeInvoiceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload>
          }
          deleteMany: {
            args: Prisma.IntakeInvoiceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IntakeInvoiceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IntakeInvoiceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload>[]
          }
          upsert: {
            args: Prisma.IntakeInvoiceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoicePayload>
          }
          aggregate: {
            args: Prisma.IntakeInvoiceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIntakeInvoice>
          }
          groupBy: {
            args: Prisma.IntakeInvoiceGroupByArgs<ExtArgs>
            result: $Utils.Optional<IntakeInvoiceGroupByOutputType>[]
          }
          count: {
            args: Prisma.IntakeInvoiceCountArgs<ExtArgs>
            result: $Utils.Optional<IntakeInvoiceCountAggregateOutputType> | number
          }
        }
      }
      IntakeExportBatch: {
        payload: Prisma.$IntakeExportBatchPayload<ExtArgs>
        fields: Prisma.IntakeExportBatchFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IntakeExportBatchFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IntakeExportBatchFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload>
          }
          findFirst: {
            args: Prisma.IntakeExportBatchFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IntakeExportBatchFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload>
          }
          findMany: {
            args: Prisma.IntakeExportBatchFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload>[]
          }
          create: {
            args: Prisma.IntakeExportBatchCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload>
          }
          createMany: {
            args: Prisma.IntakeExportBatchCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IntakeExportBatchCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload>[]
          }
          delete: {
            args: Prisma.IntakeExportBatchDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload>
          }
          update: {
            args: Prisma.IntakeExportBatchUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload>
          }
          deleteMany: {
            args: Prisma.IntakeExportBatchDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IntakeExportBatchUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IntakeExportBatchUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload>[]
          }
          upsert: {
            args: Prisma.IntakeExportBatchUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeExportBatchPayload>
          }
          aggregate: {
            args: Prisma.IntakeExportBatchAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIntakeExportBatch>
          }
          groupBy: {
            args: Prisma.IntakeExportBatchGroupByArgs<ExtArgs>
            result: $Utils.Optional<IntakeExportBatchGroupByOutputType>[]
          }
          count: {
            args: Prisma.IntakeExportBatchCountArgs<ExtArgs>
            result: $Utils.Optional<IntakeExportBatchCountAggregateOutputType> | number
          }
        }
      }
      IntakeInvoiceExport: {
        payload: Prisma.$IntakeInvoiceExportPayload<ExtArgs>
        fields: Prisma.IntakeInvoiceExportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IntakeInvoiceExportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IntakeInvoiceExportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload>
          }
          findFirst: {
            args: Prisma.IntakeInvoiceExportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IntakeInvoiceExportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload>
          }
          findMany: {
            args: Prisma.IntakeInvoiceExportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload>[]
          }
          create: {
            args: Prisma.IntakeInvoiceExportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload>
          }
          createMany: {
            args: Prisma.IntakeInvoiceExportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IntakeInvoiceExportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload>[]
          }
          delete: {
            args: Prisma.IntakeInvoiceExportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload>
          }
          update: {
            args: Prisma.IntakeInvoiceExportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload>
          }
          deleteMany: {
            args: Prisma.IntakeInvoiceExportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IntakeInvoiceExportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IntakeInvoiceExportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload>[]
          }
          upsert: {
            args: Prisma.IntakeInvoiceExportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeInvoiceExportPayload>
          }
          aggregate: {
            args: Prisma.IntakeInvoiceExportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIntakeInvoiceExport>
          }
          groupBy: {
            args: Prisma.IntakeInvoiceExportGroupByArgs<ExtArgs>
            result: $Utils.Optional<IntakeInvoiceExportGroupByOutputType>[]
          }
          count: {
            args: Prisma.IntakeInvoiceExportCountArgs<ExtArgs>
            result: $Utils.Optional<IntakeInvoiceExportCountAggregateOutputType> | number
          }
        }
      }
      IntakeAuditLog: {
        payload: Prisma.$IntakeAuditLogPayload<ExtArgs>
        fields: Prisma.IntakeAuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IntakeAuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IntakeAuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload>
          }
          findFirst: {
            args: Prisma.IntakeAuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IntakeAuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload>
          }
          findMany: {
            args: Prisma.IntakeAuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload>[]
          }
          create: {
            args: Prisma.IntakeAuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload>
          }
          createMany: {
            args: Prisma.IntakeAuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IntakeAuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload>[]
          }
          delete: {
            args: Prisma.IntakeAuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload>
          }
          update: {
            args: Prisma.IntakeAuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload>
          }
          deleteMany: {
            args: Prisma.IntakeAuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IntakeAuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IntakeAuditLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload>[]
          }
          upsert: {
            args: Prisma.IntakeAuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeAuditLogPayload>
          }
          aggregate: {
            args: Prisma.IntakeAuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIntakeAuditLog>
          }
          groupBy: {
            args: Prisma.IntakeAuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<IntakeAuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.IntakeAuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<IntakeAuditLogCountAggregateOutputType> | number
          }
        }
      }
      IntakeSetting: {
        payload: Prisma.$IntakeSettingPayload<ExtArgs>
        fields: Prisma.IntakeSettingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IntakeSettingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IntakeSettingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload>
          }
          findFirst: {
            args: Prisma.IntakeSettingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IntakeSettingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload>
          }
          findMany: {
            args: Prisma.IntakeSettingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload>[]
          }
          create: {
            args: Prisma.IntakeSettingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload>
          }
          createMany: {
            args: Prisma.IntakeSettingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IntakeSettingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload>[]
          }
          delete: {
            args: Prisma.IntakeSettingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload>
          }
          update: {
            args: Prisma.IntakeSettingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload>
          }
          deleteMany: {
            args: Prisma.IntakeSettingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IntakeSettingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IntakeSettingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload>[]
          }
          upsert: {
            args: Prisma.IntakeSettingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IntakeSettingPayload>
          }
          aggregate: {
            args: Prisma.IntakeSettingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIntakeSetting>
          }
          groupBy: {
            args: Prisma.IntakeSettingGroupByArgs<ExtArgs>
            result: $Utils.Optional<IntakeSettingGroupByOutputType>[]
          }
          count: {
            args: Prisma.IntakeSettingCountArgs<ExtArgs>
            result: $Utils.Optional<IntakeSettingCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    intakeFile?: IntakeFileOmit
    intakeInvoice?: IntakeInvoiceOmit
    intakeExportBatch?: IntakeExportBatchOmit
    intakeInvoiceExport?: IntakeInvoiceExportOmit
    intakeAuditLog?: IntakeAuditLogOmit
    intakeSetting?: IntakeSettingOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type IntakeFileCountOutputType
   */

  export type IntakeFileCountOutputType = {
    invoices: number
  }

  export type IntakeFileCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoices?: boolean | IntakeFileCountOutputTypeCountInvoicesArgs
  }

  // Custom InputTypes
  /**
   * IntakeFileCountOutputType without action
   */
  export type IntakeFileCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFileCountOutputType
     */
    select?: IntakeFileCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * IntakeFileCountOutputType without action
   */
  export type IntakeFileCountOutputTypeCountInvoicesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeInvoiceWhereInput
  }


  /**
   * Count Type IntakeInvoiceCountOutputType
   */

  export type IntakeInvoiceCountOutputType = {
    exports: number
    auditLogs: number
  }

  export type IntakeInvoiceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exports?: boolean | IntakeInvoiceCountOutputTypeCountExportsArgs
    auditLogs?: boolean | IntakeInvoiceCountOutputTypeCountAuditLogsArgs
  }

  // Custom InputTypes
  /**
   * IntakeInvoiceCountOutputType without action
   */
  export type IntakeInvoiceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceCountOutputType
     */
    select?: IntakeInvoiceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * IntakeInvoiceCountOutputType without action
   */
  export type IntakeInvoiceCountOutputTypeCountExportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeInvoiceExportWhereInput
  }

  /**
   * IntakeInvoiceCountOutputType without action
   */
  export type IntakeInvoiceCountOutputTypeCountAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeAuditLogWhereInput
  }


  /**
   * Count Type IntakeExportBatchCountOutputType
   */

  export type IntakeExportBatchCountOutputType = {
    exports: number
  }

  export type IntakeExportBatchCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exports?: boolean | IntakeExportBatchCountOutputTypeCountExportsArgs
  }

  // Custom InputTypes
  /**
   * IntakeExportBatchCountOutputType without action
   */
  export type IntakeExportBatchCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatchCountOutputType
     */
    select?: IntakeExportBatchCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * IntakeExportBatchCountOutputType without action
   */
  export type IntakeExportBatchCountOutputTypeCountExportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeInvoiceExportWhereInput
  }


  /**
   * Models
   */

  /**
   * Model IntakeFile
   */

  export type AggregateIntakeFile = {
    _count: IntakeFileCountAggregateOutputType | null
    _avg: IntakeFileAvgAggregateOutputType | null
    _sum: IntakeFileSumAggregateOutputType | null
    _min: IntakeFileMinAggregateOutputType | null
    _max: IntakeFileMaxAggregateOutputType | null
  }

  export type IntakeFileAvgAggregateOutputType = {
    sizeBytes: number | null
  }

  export type IntakeFileSumAggregateOutputType = {
    sizeBytes: number | null
  }

  export type IntakeFileMinAggregateOutputType = {
    id: string | null
    storagePath: string | null
    sha256: string | null
    mimeType: string | null
    sizeBytes: number | null
    originalName: string | null
    isSample: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
  }

  export type IntakeFileMaxAggregateOutputType = {
    id: string | null
    storagePath: string | null
    sha256: string | null
    mimeType: string | null
    sizeBytes: number | null
    originalName: string | null
    isSample: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
  }

  export type IntakeFileCountAggregateOutputType = {
    id: number
    storagePath: number
    sha256: number
    mimeType: number
    sizeBytes: number
    originalName: number
    isSample: number
    deletedAt: number
    createdAt: number
    _all: number
  }


  export type IntakeFileAvgAggregateInputType = {
    sizeBytes?: true
  }

  export type IntakeFileSumAggregateInputType = {
    sizeBytes?: true
  }

  export type IntakeFileMinAggregateInputType = {
    id?: true
    storagePath?: true
    sha256?: true
    mimeType?: true
    sizeBytes?: true
    originalName?: true
    isSample?: true
    deletedAt?: true
    createdAt?: true
  }

  export type IntakeFileMaxAggregateInputType = {
    id?: true
    storagePath?: true
    sha256?: true
    mimeType?: true
    sizeBytes?: true
    originalName?: true
    isSample?: true
    deletedAt?: true
    createdAt?: true
  }

  export type IntakeFileCountAggregateInputType = {
    id?: true
    storagePath?: true
    sha256?: true
    mimeType?: true
    sizeBytes?: true
    originalName?: true
    isSample?: true
    deletedAt?: true
    createdAt?: true
    _all?: true
  }

  export type IntakeFileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeFile to aggregate.
     */
    where?: IntakeFileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeFiles to fetch.
     */
    orderBy?: IntakeFileOrderByWithRelationInput | IntakeFileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IntakeFileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeFiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeFiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned IntakeFiles
    **/
    _count?: true | IntakeFileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: IntakeFileAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: IntakeFileSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IntakeFileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IntakeFileMaxAggregateInputType
  }

  export type GetIntakeFileAggregateType<T extends IntakeFileAggregateArgs> = {
        [P in keyof T & keyof AggregateIntakeFile]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIntakeFile[P]>
      : GetScalarType<T[P], AggregateIntakeFile[P]>
  }




  export type IntakeFileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeFileWhereInput
    orderBy?: IntakeFileOrderByWithAggregationInput | IntakeFileOrderByWithAggregationInput[]
    by: IntakeFileScalarFieldEnum[] | IntakeFileScalarFieldEnum
    having?: IntakeFileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IntakeFileCountAggregateInputType | true
    _avg?: IntakeFileAvgAggregateInputType
    _sum?: IntakeFileSumAggregateInputType
    _min?: IntakeFileMinAggregateInputType
    _max?: IntakeFileMaxAggregateInputType
  }

  export type IntakeFileGroupByOutputType = {
    id: string
    storagePath: string
    sha256: string
    mimeType: string
    sizeBytes: number
    originalName: string
    isSample: boolean
    deletedAt: Date | null
    createdAt: Date
    _count: IntakeFileCountAggregateOutputType | null
    _avg: IntakeFileAvgAggregateOutputType | null
    _sum: IntakeFileSumAggregateOutputType | null
    _min: IntakeFileMinAggregateOutputType | null
    _max: IntakeFileMaxAggregateOutputType | null
  }

  type GetIntakeFileGroupByPayload<T extends IntakeFileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IntakeFileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IntakeFileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IntakeFileGroupByOutputType[P]>
            : GetScalarType<T[P], IntakeFileGroupByOutputType[P]>
        }
      >
    >


  export type IntakeFileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    storagePath?: boolean
    sha256?: boolean
    mimeType?: boolean
    sizeBytes?: boolean
    originalName?: boolean
    isSample?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    invoices?: boolean | IntakeFile$invoicesArgs<ExtArgs>
    _count?: boolean | IntakeFileCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["intakeFile"]>

  export type IntakeFileSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    storagePath?: boolean
    sha256?: boolean
    mimeType?: boolean
    sizeBytes?: boolean
    originalName?: boolean
    isSample?: boolean
    deletedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["intakeFile"]>

  export type IntakeFileSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    storagePath?: boolean
    sha256?: boolean
    mimeType?: boolean
    sizeBytes?: boolean
    originalName?: boolean
    isSample?: boolean
    deletedAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["intakeFile"]>

  export type IntakeFileSelectScalar = {
    id?: boolean
    storagePath?: boolean
    sha256?: boolean
    mimeType?: boolean
    sizeBytes?: boolean
    originalName?: boolean
    isSample?: boolean
    deletedAt?: boolean
    createdAt?: boolean
  }

  export type IntakeFileOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "storagePath" | "sha256" | "mimeType" | "sizeBytes" | "originalName" | "isSample" | "deletedAt" | "createdAt", ExtArgs["result"]["intakeFile"]>
  export type IntakeFileInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoices?: boolean | IntakeFile$invoicesArgs<ExtArgs>
    _count?: boolean | IntakeFileCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type IntakeFileIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type IntakeFileIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $IntakeFilePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "IntakeFile"
    objects: {
      invoices: Prisma.$IntakeInvoicePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      storagePath: string
      sha256: string
      mimeType: string
      sizeBytes: number
      originalName: string
      isSample: boolean
      deletedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["intakeFile"]>
    composites: {}
  }

  type IntakeFileGetPayload<S extends boolean | null | undefined | IntakeFileDefaultArgs> = $Result.GetResult<Prisma.$IntakeFilePayload, S>

  type IntakeFileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IntakeFileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IntakeFileCountAggregateInputType | true
    }

  export interface IntakeFileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['IntakeFile'], meta: { name: 'IntakeFile' } }
    /**
     * Find zero or one IntakeFile that matches the filter.
     * @param {IntakeFileFindUniqueArgs} args - Arguments to find a IntakeFile
     * @example
     * // Get one IntakeFile
     * const intakeFile = await prisma.intakeFile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IntakeFileFindUniqueArgs>(args: SelectSubset<T, IntakeFileFindUniqueArgs<ExtArgs>>): Prisma__IntakeFileClient<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one IntakeFile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IntakeFileFindUniqueOrThrowArgs} args - Arguments to find a IntakeFile
     * @example
     * // Get one IntakeFile
     * const intakeFile = await prisma.intakeFile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IntakeFileFindUniqueOrThrowArgs>(args: SelectSubset<T, IntakeFileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IntakeFileClient<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeFile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeFileFindFirstArgs} args - Arguments to find a IntakeFile
     * @example
     * // Get one IntakeFile
     * const intakeFile = await prisma.intakeFile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IntakeFileFindFirstArgs>(args?: SelectSubset<T, IntakeFileFindFirstArgs<ExtArgs>>): Prisma__IntakeFileClient<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeFile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeFileFindFirstOrThrowArgs} args - Arguments to find a IntakeFile
     * @example
     * // Get one IntakeFile
     * const intakeFile = await prisma.intakeFile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IntakeFileFindFirstOrThrowArgs>(args?: SelectSubset<T, IntakeFileFindFirstOrThrowArgs<ExtArgs>>): Prisma__IntakeFileClient<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more IntakeFiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeFileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all IntakeFiles
     * const intakeFiles = await prisma.intakeFile.findMany()
     * 
     * // Get first 10 IntakeFiles
     * const intakeFiles = await prisma.intakeFile.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const intakeFileWithIdOnly = await prisma.intakeFile.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IntakeFileFindManyArgs>(args?: SelectSubset<T, IntakeFileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a IntakeFile.
     * @param {IntakeFileCreateArgs} args - Arguments to create a IntakeFile.
     * @example
     * // Create one IntakeFile
     * const IntakeFile = await prisma.intakeFile.create({
     *   data: {
     *     // ... data to create a IntakeFile
     *   }
     * })
     * 
     */
    create<T extends IntakeFileCreateArgs>(args: SelectSubset<T, IntakeFileCreateArgs<ExtArgs>>): Prisma__IntakeFileClient<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many IntakeFiles.
     * @param {IntakeFileCreateManyArgs} args - Arguments to create many IntakeFiles.
     * @example
     * // Create many IntakeFiles
     * const intakeFile = await prisma.intakeFile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IntakeFileCreateManyArgs>(args?: SelectSubset<T, IntakeFileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many IntakeFiles and returns the data saved in the database.
     * @param {IntakeFileCreateManyAndReturnArgs} args - Arguments to create many IntakeFiles.
     * @example
     * // Create many IntakeFiles
     * const intakeFile = await prisma.intakeFile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many IntakeFiles and only return the `id`
     * const intakeFileWithIdOnly = await prisma.intakeFile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IntakeFileCreateManyAndReturnArgs>(args?: SelectSubset<T, IntakeFileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a IntakeFile.
     * @param {IntakeFileDeleteArgs} args - Arguments to delete one IntakeFile.
     * @example
     * // Delete one IntakeFile
     * const IntakeFile = await prisma.intakeFile.delete({
     *   where: {
     *     // ... filter to delete one IntakeFile
     *   }
     * })
     * 
     */
    delete<T extends IntakeFileDeleteArgs>(args: SelectSubset<T, IntakeFileDeleteArgs<ExtArgs>>): Prisma__IntakeFileClient<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one IntakeFile.
     * @param {IntakeFileUpdateArgs} args - Arguments to update one IntakeFile.
     * @example
     * // Update one IntakeFile
     * const intakeFile = await prisma.intakeFile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IntakeFileUpdateArgs>(args: SelectSubset<T, IntakeFileUpdateArgs<ExtArgs>>): Prisma__IntakeFileClient<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more IntakeFiles.
     * @param {IntakeFileDeleteManyArgs} args - Arguments to filter IntakeFiles to delete.
     * @example
     * // Delete a few IntakeFiles
     * const { count } = await prisma.intakeFile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IntakeFileDeleteManyArgs>(args?: SelectSubset<T, IntakeFileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeFiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeFileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many IntakeFiles
     * const intakeFile = await prisma.intakeFile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IntakeFileUpdateManyArgs>(args: SelectSubset<T, IntakeFileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeFiles and returns the data updated in the database.
     * @param {IntakeFileUpdateManyAndReturnArgs} args - Arguments to update many IntakeFiles.
     * @example
     * // Update many IntakeFiles
     * const intakeFile = await prisma.intakeFile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more IntakeFiles and only return the `id`
     * const intakeFileWithIdOnly = await prisma.intakeFile.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends IntakeFileUpdateManyAndReturnArgs>(args: SelectSubset<T, IntakeFileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one IntakeFile.
     * @param {IntakeFileUpsertArgs} args - Arguments to update or create a IntakeFile.
     * @example
     * // Update or create a IntakeFile
     * const intakeFile = await prisma.intakeFile.upsert({
     *   create: {
     *     // ... data to create a IntakeFile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the IntakeFile we want to update
     *   }
     * })
     */
    upsert<T extends IntakeFileUpsertArgs>(args: SelectSubset<T, IntakeFileUpsertArgs<ExtArgs>>): Prisma__IntakeFileClient<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of IntakeFiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeFileCountArgs} args - Arguments to filter IntakeFiles to count.
     * @example
     * // Count the number of IntakeFiles
     * const count = await prisma.intakeFile.count({
     *   where: {
     *     // ... the filter for the IntakeFiles we want to count
     *   }
     * })
    **/
    count<T extends IntakeFileCountArgs>(
      args?: Subset<T, IntakeFileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IntakeFileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a IntakeFile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeFileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IntakeFileAggregateArgs>(args: Subset<T, IntakeFileAggregateArgs>): Prisma.PrismaPromise<GetIntakeFileAggregateType<T>>

    /**
     * Group by IntakeFile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeFileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IntakeFileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IntakeFileGroupByArgs['orderBy'] }
        : { orderBy?: IntakeFileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IntakeFileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIntakeFileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the IntakeFile model
   */
  readonly fields: IntakeFileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for IntakeFile.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IntakeFileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    invoices<T extends IntakeFile$invoicesArgs<ExtArgs> = {}>(args?: Subset<T, IntakeFile$invoicesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the IntakeFile model
   */
  interface IntakeFileFieldRefs {
    readonly id: FieldRef<"IntakeFile", 'String'>
    readonly storagePath: FieldRef<"IntakeFile", 'String'>
    readonly sha256: FieldRef<"IntakeFile", 'String'>
    readonly mimeType: FieldRef<"IntakeFile", 'String'>
    readonly sizeBytes: FieldRef<"IntakeFile", 'Int'>
    readonly originalName: FieldRef<"IntakeFile", 'String'>
    readonly isSample: FieldRef<"IntakeFile", 'Boolean'>
    readonly deletedAt: FieldRef<"IntakeFile", 'DateTime'>
    readonly createdAt: FieldRef<"IntakeFile", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * IntakeFile findUnique
   */
  export type IntakeFileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
    /**
     * Filter, which IntakeFile to fetch.
     */
    where: IntakeFileWhereUniqueInput
  }

  /**
   * IntakeFile findUniqueOrThrow
   */
  export type IntakeFileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
    /**
     * Filter, which IntakeFile to fetch.
     */
    where: IntakeFileWhereUniqueInput
  }

  /**
   * IntakeFile findFirst
   */
  export type IntakeFileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
    /**
     * Filter, which IntakeFile to fetch.
     */
    where?: IntakeFileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeFiles to fetch.
     */
    orderBy?: IntakeFileOrderByWithRelationInput | IntakeFileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeFiles.
     */
    cursor?: IntakeFileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeFiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeFiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeFiles.
     */
    distinct?: IntakeFileScalarFieldEnum | IntakeFileScalarFieldEnum[]
  }

  /**
   * IntakeFile findFirstOrThrow
   */
  export type IntakeFileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
    /**
     * Filter, which IntakeFile to fetch.
     */
    where?: IntakeFileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeFiles to fetch.
     */
    orderBy?: IntakeFileOrderByWithRelationInput | IntakeFileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeFiles.
     */
    cursor?: IntakeFileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeFiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeFiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeFiles.
     */
    distinct?: IntakeFileScalarFieldEnum | IntakeFileScalarFieldEnum[]
  }

  /**
   * IntakeFile findMany
   */
  export type IntakeFileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
    /**
     * Filter, which IntakeFiles to fetch.
     */
    where?: IntakeFileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeFiles to fetch.
     */
    orderBy?: IntakeFileOrderByWithRelationInput | IntakeFileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing IntakeFiles.
     */
    cursor?: IntakeFileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeFiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeFiles.
     */
    skip?: number
    distinct?: IntakeFileScalarFieldEnum | IntakeFileScalarFieldEnum[]
  }

  /**
   * IntakeFile create
   */
  export type IntakeFileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
    /**
     * The data needed to create a IntakeFile.
     */
    data: XOR<IntakeFileCreateInput, IntakeFileUncheckedCreateInput>
  }

  /**
   * IntakeFile createMany
   */
  export type IntakeFileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many IntakeFiles.
     */
    data: IntakeFileCreateManyInput | IntakeFileCreateManyInput[]
  }

  /**
   * IntakeFile createManyAndReturn
   */
  export type IntakeFileCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * The data used to create many IntakeFiles.
     */
    data: IntakeFileCreateManyInput | IntakeFileCreateManyInput[]
  }

  /**
   * IntakeFile update
   */
  export type IntakeFileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
    /**
     * The data needed to update a IntakeFile.
     */
    data: XOR<IntakeFileUpdateInput, IntakeFileUncheckedUpdateInput>
    /**
     * Choose, which IntakeFile to update.
     */
    where: IntakeFileWhereUniqueInput
  }

  /**
   * IntakeFile updateMany
   */
  export type IntakeFileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update IntakeFiles.
     */
    data: XOR<IntakeFileUpdateManyMutationInput, IntakeFileUncheckedUpdateManyInput>
    /**
     * Filter which IntakeFiles to update
     */
    where?: IntakeFileWhereInput
    /**
     * Limit how many IntakeFiles to update.
     */
    limit?: number
  }

  /**
   * IntakeFile updateManyAndReturn
   */
  export type IntakeFileUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * The data used to update IntakeFiles.
     */
    data: XOR<IntakeFileUpdateManyMutationInput, IntakeFileUncheckedUpdateManyInput>
    /**
     * Filter which IntakeFiles to update
     */
    where?: IntakeFileWhereInput
    /**
     * Limit how many IntakeFiles to update.
     */
    limit?: number
  }

  /**
   * IntakeFile upsert
   */
  export type IntakeFileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
    /**
     * The filter to search for the IntakeFile to update in case it exists.
     */
    where: IntakeFileWhereUniqueInput
    /**
     * In case the IntakeFile found by the `where` argument doesn't exist, create a new IntakeFile with this data.
     */
    create: XOR<IntakeFileCreateInput, IntakeFileUncheckedCreateInput>
    /**
     * In case the IntakeFile was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IntakeFileUpdateInput, IntakeFileUncheckedUpdateInput>
  }

  /**
   * IntakeFile delete
   */
  export type IntakeFileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
    /**
     * Filter which IntakeFile to delete.
     */
    where: IntakeFileWhereUniqueInput
  }

  /**
   * IntakeFile deleteMany
   */
  export type IntakeFileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeFiles to delete
     */
    where?: IntakeFileWhereInput
    /**
     * Limit how many IntakeFiles to delete.
     */
    limit?: number
  }

  /**
   * IntakeFile.invoices
   */
  export type IntakeFile$invoicesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    where?: IntakeInvoiceWhereInput
    orderBy?: IntakeInvoiceOrderByWithRelationInput | IntakeInvoiceOrderByWithRelationInput[]
    cursor?: IntakeInvoiceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IntakeInvoiceScalarFieldEnum | IntakeInvoiceScalarFieldEnum[]
  }

  /**
   * IntakeFile without action
   */
  export type IntakeFileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeFile
     */
    select?: IntakeFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeFile
     */
    omit?: IntakeFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeFileInclude<ExtArgs> | null
  }


  /**
   * Model IntakeInvoice
   */

  export type AggregateIntakeInvoice = {
    _count: IntakeInvoiceCountAggregateOutputType | null
    _avg: IntakeInvoiceAvgAggregateOutputType | null
    _sum: IntakeInvoiceSumAggregateOutputType | null
    _min: IntakeInvoiceMinAggregateOutputType | null
    _max: IntakeInvoiceMaxAggregateOutputType | null
  }

  export type IntakeInvoiceAvgAggregateOutputType = {
    subtotal: number | null
    gstAmount: number | null
    total: number | null
  }

  export type IntakeInvoiceSumAggregateOutputType = {
    subtotal: number | null
    gstAmount: number | null
    total: number | null
  }

  export type IntakeInvoiceMinAggregateOutputType = {
    id: string | null
    status: string | null
    supplierName: string | null
    supplierAbn: string | null
    invoiceNumber: string | null
    invoiceDate: Date | null
    dueDate: Date | null
    currency: string | null
    lineItems: string | null
    subtotal: number | null
    gstAmount: number | null
    total: number | null
    notes: string | null
    fieldConfidence: string | null
    flags: string | null
    sessionId: string | null
    fileId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type IntakeInvoiceMaxAggregateOutputType = {
    id: string | null
    status: string | null
    supplierName: string | null
    supplierAbn: string | null
    invoiceNumber: string | null
    invoiceDate: Date | null
    dueDate: Date | null
    currency: string | null
    lineItems: string | null
    subtotal: number | null
    gstAmount: number | null
    total: number | null
    notes: string | null
    fieldConfidence: string | null
    flags: string | null
    sessionId: string | null
    fileId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type IntakeInvoiceCountAggregateOutputType = {
    id: number
    status: number
    supplierName: number
    supplierAbn: number
    invoiceNumber: number
    invoiceDate: number
    dueDate: number
    currency: number
    lineItems: number
    subtotal: number
    gstAmount: number
    total: number
    notes: number
    fieldConfidence: number
    flags: number
    sessionId: number
    fileId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type IntakeInvoiceAvgAggregateInputType = {
    subtotal?: true
    gstAmount?: true
    total?: true
  }

  export type IntakeInvoiceSumAggregateInputType = {
    subtotal?: true
    gstAmount?: true
    total?: true
  }

  export type IntakeInvoiceMinAggregateInputType = {
    id?: true
    status?: true
    supplierName?: true
    supplierAbn?: true
    invoiceNumber?: true
    invoiceDate?: true
    dueDate?: true
    currency?: true
    lineItems?: true
    subtotal?: true
    gstAmount?: true
    total?: true
    notes?: true
    fieldConfidence?: true
    flags?: true
    sessionId?: true
    fileId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type IntakeInvoiceMaxAggregateInputType = {
    id?: true
    status?: true
    supplierName?: true
    supplierAbn?: true
    invoiceNumber?: true
    invoiceDate?: true
    dueDate?: true
    currency?: true
    lineItems?: true
    subtotal?: true
    gstAmount?: true
    total?: true
    notes?: true
    fieldConfidence?: true
    flags?: true
    sessionId?: true
    fileId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type IntakeInvoiceCountAggregateInputType = {
    id?: true
    status?: true
    supplierName?: true
    supplierAbn?: true
    invoiceNumber?: true
    invoiceDate?: true
    dueDate?: true
    currency?: true
    lineItems?: true
    subtotal?: true
    gstAmount?: true
    total?: true
    notes?: true
    fieldConfidence?: true
    flags?: true
    sessionId?: true
    fileId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type IntakeInvoiceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeInvoice to aggregate.
     */
    where?: IntakeInvoiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeInvoices to fetch.
     */
    orderBy?: IntakeInvoiceOrderByWithRelationInput | IntakeInvoiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IntakeInvoiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeInvoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeInvoices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned IntakeInvoices
    **/
    _count?: true | IntakeInvoiceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: IntakeInvoiceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: IntakeInvoiceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IntakeInvoiceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IntakeInvoiceMaxAggregateInputType
  }

  export type GetIntakeInvoiceAggregateType<T extends IntakeInvoiceAggregateArgs> = {
        [P in keyof T & keyof AggregateIntakeInvoice]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIntakeInvoice[P]>
      : GetScalarType<T[P], AggregateIntakeInvoice[P]>
  }




  export type IntakeInvoiceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeInvoiceWhereInput
    orderBy?: IntakeInvoiceOrderByWithAggregationInput | IntakeInvoiceOrderByWithAggregationInput[]
    by: IntakeInvoiceScalarFieldEnum[] | IntakeInvoiceScalarFieldEnum
    having?: IntakeInvoiceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IntakeInvoiceCountAggregateInputType | true
    _avg?: IntakeInvoiceAvgAggregateInputType
    _sum?: IntakeInvoiceSumAggregateInputType
    _min?: IntakeInvoiceMinAggregateInputType
    _max?: IntakeInvoiceMaxAggregateInputType
  }

  export type IntakeInvoiceGroupByOutputType = {
    id: string
    status: string
    supplierName: string | null
    supplierAbn: string | null
    invoiceNumber: string | null
    invoiceDate: Date | null
    dueDate: Date | null
    currency: string | null
    lineItems: string
    subtotal: number | null
    gstAmount: number | null
    total: number | null
    notes: string | null
    fieldConfidence: string
    flags: string
    sessionId: string | null
    fileId: string
    createdAt: Date
    updatedAt: Date
    _count: IntakeInvoiceCountAggregateOutputType | null
    _avg: IntakeInvoiceAvgAggregateOutputType | null
    _sum: IntakeInvoiceSumAggregateOutputType | null
    _min: IntakeInvoiceMinAggregateOutputType | null
    _max: IntakeInvoiceMaxAggregateOutputType | null
  }

  type GetIntakeInvoiceGroupByPayload<T extends IntakeInvoiceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IntakeInvoiceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IntakeInvoiceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IntakeInvoiceGroupByOutputType[P]>
            : GetScalarType<T[P], IntakeInvoiceGroupByOutputType[P]>
        }
      >
    >


  export type IntakeInvoiceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    status?: boolean
    supplierName?: boolean
    supplierAbn?: boolean
    invoiceNumber?: boolean
    invoiceDate?: boolean
    dueDate?: boolean
    currency?: boolean
    lineItems?: boolean
    subtotal?: boolean
    gstAmount?: boolean
    total?: boolean
    notes?: boolean
    fieldConfidence?: boolean
    flags?: boolean
    sessionId?: boolean
    fileId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    file?: boolean | IntakeFileDefaultArgs<ExtArgs>
    exports?: boolean | IntakeInvoice$exportsArgs<ExtArgs>
    auditLogs?: boolean | IntakeInvoice$auditLogsArgs<ExtArgs>
    _count?: boolean | IntakeInvoiceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["intakeInvoice"]>

  export type IntakeInvoiceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    status?: boolean
    supplierName?: boolean
    supplierAbn?: boolean
    invoiceNumber?: boolean
    invoiceDate?: boolean
    dueDate?: boolean
    currency?: boolean
    lineItems?: boolean
    subtotal?: boolean
    gstAmount?: boolean
    total?: boolean
    notes?: boolean
    fieldConfidence?: boolean
    flags?: boolean
    sessionId?: boolean
    fileId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    file?: boolean | IntakeFileDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["intakeInvoice"]>

  export type IntakeInvoiceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    status?: boolean
    supplierName?: boolean
    supplierAbn?: boolean
    invoiceNumber?: boolean
    invoiceDate?: boolean
    dueDate?: boolean
    currency?: boolean
    lineItems?: boolean
    subtotal?: boolean
    gstAmount?: boolean
    total?: boolean
    notes?: boolean
    fieldConfidence?: boolean
    flags?: boolean
    sessionId?: boolean
    fileId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    file?: boolean | IntakeFileDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["intakeInvoice"]>

  export type IntakeInvoiceSelectScalar = {
    id?: boolean
    status?: boolean
    supplierName?: boolean
    supplierAbn?: boolean
    invoiceNumber?: boolean
    invoiceDate?: boolean
    dueDate?: boolean
    currency?: boolean
    lineItems?: boolean
    subtotal?: boolean
    gstAmount?: boolean
    total?: boolean
    notes?: boolean
    fieldConfidence?: boolean
    flags?: boolean
    sessionId?: boolean
    fileId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type IntakeInvoiceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "status" | "supplierName" | "supplierAbn" | "invoiceNumber" | "invoiceDate" | "dueDate" | "currency" | "lineItems" | "subtotal" | "gstAmount" | "total" | "notes" | "fieldConfidence" | "flags" | "sessionId" | "fileId" | "createdAt" | "updatedAt", ExtArgs["result"]["intakeInvoice"]>
  export type IntakeInvoiceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    file?: boolean | IntakeFileDefaultArgs<ExtArgs>
    exports?: boolean | IntakeInvoice$exportsArgs<ExtArgs>
    auditLogs?: boolean | IntakeInvoice$auditLogsArgs<ExtArgs>
    _count?: boolean | IntakeInvoiceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type IntakeInvoiceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    file?: boolean | IntakeFileDefaultArgs<ExtArgs>
  }
  export type IntakeInvoiceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    file?: boolean | IntakeFileDefaultArgs<ExtArgs>
  }

  export type $IntakeInvoicePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "IntakeInvoice"
    objects: {
      file: Prisma.$IntakeFilePayload<ExtArgs>
      exports: Prisma.$IntakeInvoiceExportPayload<ExtArgs>[]
      auditLogs: Prisma.$IntakeAuditLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      status: string
      supplierName: string | null
      supplierAbn: string | null
      invoiceNumber: string | null
      invoiceDate: Date | null
      dueDate: Date | null
      currency: string | null
      lineItems: string
      subtotal: number | null
      gstAmount: number | null
      total: number | null
      notes: string | null
      fieldConfidence: string
      flags: string
      sessionId: string | null
      fileId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["intakeInvoice"]>
    composites: {}
  }

  type IntakeInvoiceGetPayload<S extends boolean | null | undefined | IntakeInvoiceDefaultArgs> = $Result.GetResult<Prisma.$IntakeInvoicePayload, S>

  type IntakeInvoiceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IntakeInvoiceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IntakeInvoiceCountAggregateInputType | true
    }

  export interface IntakeInvoiceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['IntakeInvoice'], meta: { name: 'IntakeInvoice' } }
    /**
     * Find zero or one IntakeInvoice that matches the filter.
     * @param {IntakeInvoiceFindUniqueArgs} args - Arguments to find a IntakeInvoice
     * @example
     * // Get one IntakeInvoice
     * const intakeInvoice = await prisma.intakeInvoice.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IntakeInvoiceFindUniqueArgs>(args: SelectSubset<T, IntakeInvoiceFindUniqueArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one IntakeInvoice that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IntakeInvoiceFindUniqueOrThrowArgs} args - Arguments to find a IntakeInvoice
     * @example
     * // Get one IntakeInvoice
     * const intakeInvoice = await prisma.intakeInvoice.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IntakeInvoiceFindUniqueOrThrowArgs>(args: SelectSubset<T, IntakeInvoiceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeInvoice that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceFindFirstArgs} args - Arguments to find a IntakeInvoice
     * @example
     * // Get one IntakeInvoice
     * const intakeInvoice = await prisma.intakeInvoice.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IntakeInvoiceFindFirstArgs>(args?: SelectSubset<T, IntakeInvoiceFindFirstArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeInvoice that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceFindFirstOrThrowArgs} args - Arguments to find a IntakeInvoice
     * @example
     * // Get one IntakeInvoice
     * const intakeInvoice = await prisma.intakeInvoice.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IntakeInvoiceFindFirstOrThrowArgs>(args?: SelectSubset<T, IntakeInvoiceFindFirstOrThrowArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more IntakeInvoices that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all IntakeInvoices
     * const intakeInvoices = await prisma.intakeInvoice.findMany()
     * 
     * // Get first 10 IntakeInvoices
     * const intakeInvoices = await prisma.intakeInvoice.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const intakeInvoiceWithIdOnly = await prisma.intakeInvoice.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IntakeInvoiceFindManyArgs>(args?: SelectSubset<T, IntakeInvoiceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a IntakeInvoice.
     * @param {IntakeInvoiceCreateArgs} args - Arguments to create a IntakeInvoice.
     * @example
     * // Create one IntakeInvoice
     * const IntakeInvoice = await prisma.intakeInvoice.create({
     *   data: {
     *     // ... data to create a IntakeInvoice
     *   }
     * })
     * 
     */
    create<T extends IntakeInvoiceCreateArgs>(args: SelectSubset<T, IntakeInvoiceCreateArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many IntakeInvoices.
     * @param {IntakeInvoiceCreateManyArgs} args - Arguments to create many IntakeInvoices.
     * @example
     * // Create many IntakeInvoices
     * const intakeInvoice = await prisma.intakeInvoice.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IntakeInvoiceCreateManyArgs>(args?: SelectSubset<T, IntakeInvoiceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many IntakeInvoices and returns the data saved in the database.
     * @param {IntakeInvoiceCreateManyAndReturnArgs} args - Arguments to create many IntakeInvoices.
     * @example
     * // Create many IntakeInvoices
     * const intakeInvoice = await prisma.intakeInvoice.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many IntakeInvoices and only return the `id`
     * const intakeInvoiceWithIdOnly = await prisma.intakeInvoice.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IntakeInvoiceCreateManyAndReturnArgs>(args?: SelectSubset<T, IntakeInvoiceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a IntakeInvoice.
     * @param {IntakeInvoiceDeleteArgs} args - Arguments to delete one IntakeInvoice.
     * @example
     * // Delete one IntakeInvoice
     * const IntakeInvoice = await prisma.intakeInvoice.delete({
     *   where: {
     *     // ... filter to delete one IntakeInvoice
     *   }
     * })
     * 
     */
    delete<T extends IntakeInvoiceDeleteArgs>(args: SelectSubset<T, IntakeInvoiceDeleteArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one IntakeInvoice.
     * @param {IntakeInvoiceUpdateArgs} args - Arguments to update one IntakeInvoice.
     * @example
     * // Update one IntakeInvoice
     * const intakeInvoice = await prisma.intakeInvoice.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IntakeInvoiceUpdateArgs>(args: SelectSubset<T, IntakeInvoiceUpdateArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more IntakeInvoices.
     * @param {IntakeInvoiceDeleteManyArgs} args - Arguments to filter IntakeInvoices to delete.
     * @example
     * // Delete a few IntakeInvoices
     * const { count } = await prisma.intakeInvoice.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IntakeInvoiceDeleteManyArgs>(args?: SelectSubset<T, IntakeInvoiceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeInvoices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many IntakeInvoices
     * const intakeInvoice = await prisma.intakeInvoice.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IntakeInvoiceUpdateManyArgs>(args: SelectSubset<T, IntakeInvoiceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeInvoices and returns the data updated in the database.
     * @param {IntakeInvoiceUpdateManyAndReturnArgs} args - Arguments to update many IntakeInvoices.
     * @example
     * // Update many IntakeInvoices
     * const intakeInvoice = await prisma.intakeInvoice.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more IntakeInvoices and only return the `id`
     * const intakeInvoiceWithIdOnly = await prisma.intakeInvoice.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends IntakeInvoiceUpdateManyAndReturnArgs>(args: SelectSubset<T, IntakeInvoiceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one IntakeInvoice.
     * @param {IntakeInvoiceUpsertArgs} args - Arguments to update or create a IntakeInvoice.
     * @example
     * // Update or create a IntakeInvoice
     * const intakeInvoice = await prisma.intakeInvoice.upsert({
     *   create: {
     *     // ... data to create a IntakeInvoice
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the IntakeInvoice we want to update
     *   }
     * })
     */
    upsert<T extends IntakeInvoiceUpsertArgs>(args: SelectSubset<T, IntakeInvoiceUpsertArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of IntakeInvoices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceCountArgs} args - Arguments to filter IntakeInvoices to count.
     * @example
     * // Count the number of IntakeInvoices
     * const count = await prisma.intakeInvoice.count({
     *   where: {
     *     // ... the filter for the IntakeInvoices we want to count
     *   }
     * })
    **/
    count<T extends IntakeInvoiceCountArgs>(
      args?: Subset<T, IntakeInvoiceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IntakeInvoiceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a IntakeInvoice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IntakeInvoiceAggregateArgs>(args: Subset<T, IntakeInvoiceAggregateArgs>): Prisma.PrismaPromise<GetIntakeInvoiceAggregateType<T>>

    /**
     * Group by IntakeInvoice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IntakeInvoiceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IntakeInvoiceGroupByArgs['orderBy'] }
        : { orderBy?: IntakeInvoiceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IntakeInvoiceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIntakeInvoiceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the IntakeInvoice model
   */
  readonly fields: IntakeInvoiceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for IntakeInvoice.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IntakeInvoiceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    file<T extends IntakeFileDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IntakeFileDefaultArgs<ExtArgs>>): Prisma__IntakeFileClient<$Result.GetResult<Prisma.$IntakeFilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    exports<T extends IntakeInvoice$exportsArgs<ExtArgs> = {}>(args?: Subset<T, IntakeInvoice$exportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    auditLogs<T extends IntakeInvoice$auditLogsArgs<ExtArgs> = {}>(args?: Subset<T, IntakeInvoice$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the IntakeInvoice model
   */
  interface IntakeInvoiceFieldRefs {
    readonly id: FieldRef<"IntakeInvoice", 'String'>
    readonly status: FieldRef<"IntakeInvoice", 'String'>
    readonly supplierName: FieldRef<"IntakeInvoice", 'String'>
    readonly supplierAbn: FieldRef<"IntakeInvoice", 'String'>
    readonly invoiceNumber: FieldRef<"IntakeInvoice", 'String'>
    readonly invoiceDate: FieldRef<"IntakeInvoice", 'DateTime'>
    readonly dueDate: FieldRef<"IntakeInvoice", 'DateTime'>
    readonly currency: FieldRef<"IntakeInvoice", 'String'>
    readonly lineItems: FieldRef<"IntakeInvoice", 'String'>
    readonly subtotal: FieldRef<"IntakeInvoice", 'Float'>
    readonly gstAmount: FieldRef<"IntakeInvoice", 'Float'>
    readonly total: FieldRef<"IntakeInvoice", 'Float'>
    readonly notes: FieldRef<"IntakeInvoice", 'String'>
    readonly fieldConfidence: FieldRef<"IntakeInvoice", 'String'>
    readonly flags: FieldRef<"IntakeInvoice", 'String'>
    readonly sessionId: FieldRef<"IntakeInvoice", 'String'>
    readonly fileId: FieldRef<"IntakeInvoice", 'String'>
    readonly createdAt: FieldRef<"IntakeInvoice", 'DateTime'>
    readonly updatedAt: FieldRef<"IntakeInvoice", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * IntakeInvoice findUnique
   */
  export type IntakeInvoiceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoice to fetch.
     */
    where: IntakeInvoiceWhereUniqueInput
  }

  /**
   * IntakeInvoice findUniqueOrThrow
   */
  export type IntakeInvoiceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoice to fetch.
     */
    where: IntakeInvoiceWhereUniqueInput
  }

  /**
   * IntakeInvoice findFirst
   */
  export type IntakeInvoiceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoice to fetch.
     */
    where?: IntakeInvoiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeInvoices to fetch.
     */
    orderBy?: IntakeInvoiceOrderByWithRelationInput | IntakeInvoiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeInvoices.
     */
    cursor?: IntakeInvoiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeInvoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeInvoices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeInvoices.
     */
    distinct?: IntakeInvoiceScalarFieldEnum | IntakeInvoiceScalarFieldEnum[]
  }

  /**
   * IntakeInvoice findFirstOrThrow
   */
  export type IntakeInvoiceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoice to fetch.
     */
    where?: IntakeInvoiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeInvoices to fetch.
     */
    orderBy?: IntakeInvoiceOrderByWithRelationInput | IntakeInvoiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeInvoices.
     */
    cursor?: IntakeInvoiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeInvoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeInvoices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeInvoices.
     */
    distinct?: IntakeInvoiceScalarFieldEnum | IntakeInvoiceScalarFieldEnum[]
  }

  /**
   * IntakeInvoice findMany
   */
  export type IntakeInvoiceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoices to fetch.
     */
    where?: IntakeInvoiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeInvoices to fetch.
     */
    orderBy?: IntakeInvoiceOrderByWithRelationInput | IntakeInvoiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing IntakeInvoices.
     */
    cursor?: IntakeInvoiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeInvoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeInvoices.
     */
    skip?: number
    distinct?: IntakeInvoiceScalarFieldEnum | IntakeInvoiceScalarFieldEnum[]
  }

  /**
   * IntakeInvoice create
   */
  export type IntakeInvoiceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    /**
     * The data needed to create a IntakeInvoice.
     */
    data: XOR<IntakeInvoiceCreateInput, IntakeInvoiceUncheckedCreateInput>
  }

  /**
   * IntakeInvoice createMany
   */
  export type IntakeInvoiceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many IntakeInvoices.
     */
    data: IntakeInvoiceCreateManyInput | IntakeInvoiceCreateManyInput[]
  }

  /**
   * IntakeInvoice createManyAndReturn
   */
  export type IntakeInvoiceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * The data used to create many IntakeInvoices.
     */
    data: IntakeInvoiceCreateManyInput | IntakeInvoiceCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * IntakeInvoice update
   */
  export type IntakeInvoiceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    /**
     * The data needed to update a IntakeInvoice.
     */
    data: XOR<IntakeInvoiceUpdateInput, IntakeInvoiceUncheckedUpdateInput>
    /**
     * Choose, which IntakeInvoice to update.
     */
    where: IntakeInvoiceWhereUniqueInput
  }

  /**
   * IntakeInvoice updateMany
   */
  export type IntakeInvoiceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update IntakeInvoices.
     */
    data: XOR<IntakeInvoiceUpdateManyMutationInput, IntakeInvoiceUncheckedUpdateManyInput>
    /**
     * Filter which IntakeInvoices to update
     */
    where?: IntakeInvoiceWhereInput
    /**
     * Limit how many IntakeInvoices to update.
     */
    limit?: number
  }

  /**
   * IntakeInvoice updateManyAndReturn
   */
  export type IntakeInvoiceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * The data used to update IntakeInvoices.
     */
    data: XOR<IntakeInvoiceUpdateManyMutationInput, IntakeInvoiceUncheckedUpdateManyInput>
    /**
     * Filter which IntakeInvoices to update
     */
    where?: IntakeInvoiceWhereInput
    /**
     * Limit how many IntakeInvoices to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * IntakeInvoice upsert
   */
  export type IntakeInvoiceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    /**
     * The filter to search for the IntakeInvoice to update in case it exists.
     */
    where: IntakeInvoiceWhereUniqueInput
    /**
     * In case the IntakeInvoice found by the `where` argument doesn't exist, create a new IntakeInvoice with this data.
     */
    create: XOR<IntakeInvoiceCreateInput, IntakeInvoiceUncheckedCreateInput>
    /**
     * In case the IntakeInvoice was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IntakeInvoiceUpdateInput, IntakeInvoiceUncheckedUpdateInput>
  }

  /**
   * IntakeInvoice delete
   */
  export type IntakeInvoiceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    /**
     * Filter which IntakeInvoice to delete.
     */
    where: IntakeInvoiceWhereUniqueInput
  }

  /**
   * IntakeInvoice deleteMany
   */
  export type IntakeInvoiceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeInvoices to delete
     */
    where?: IntakeInvoiceWhereInput
    /**
     * Limit how many IntakeInvoices to delete.
     */
    limit?: number
  }

  /**
   * IntakeInvoice.exports
   */
  export type IntakeInvoice$exportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    where?: IntakeInvoiceExportWhereInput
    orderBy?: IntakeInvoiceExportOrderByWithRelationInput | IntakeInvoiceExportOrderByWithRelationInput[]
    cursor?: IntakeInvoiceExportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IntakeInvoiceExportScalarFieldEnum | IntakeInvoiceExportScalarFieldEnum[]
  }

  /**
   * IntakeInvoice.auditLogs
   */
  export type IntakeInvoice$auditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    where?: IntakeAuditLogWhereInput
    orderBy?: IntakeAuditLogOrderByWithRelationInput | IntakeAuditLogOrderByWithRelationInput[]
    cursor?: IntakeAuditLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IntakeAuditLogScalarFieldEnum | IntakeAuditLogScalarFieldEnum[]
  }

  /**
   * IntakeInvoice without action
   */
  export type IntakeInvoiceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
  }


  /**
   * Model IntakeExportBatch
   */

  export type AggregateIntakeExportBatch = {
    _count: IntakeExportBatchCountAggregateOutputType | null
    _avg: IntakeExportBatchAvgAggregateOutputType | null
    _sum: IntakeExportBatchSumAggregateOutputType | null
    _min: IntakeExportBatchMinAggregateOutputType | null
    _max: IntakeExportBatchMaxAggregateOutputType | null
  }

  export type IntakeExportBatchAvgAggregateOutputType = {
    rowCount: number | null
  }

  export type IntakeExportBatchSumAggregateOutputType = {
    rowCount: number | null
  }

  export type IntakeExportBatchMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    rowCount: number | null
  }

  export type IntakeExportBatchMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    rowCount: number | null
  }

  export type IntakeExportBatchCountAggregateOutputType = {
    id: number
    createdAt: number
    rowCount: number
    _all: number
  }


  export type IntakeExportBatchAvgAggregateInputType = {
    rowCount?: true
  }

  export type IntakeExportBatchSumAggregateInputType = {
    rowCount?: true
  }

  export type IntakeExportBatchMinAggregateInputType = {
    id?: true
    createdAt?: true
    rowCount?: true
  }

  export type IntakeExportBatchMaxAggregateInputType = {
    id?: true
    createdAt?: true
    rowCount?: true
  }

  export type IntakeExportBatchCountAggregateInputType = {
    id?: true
    createdAt?: true
    rowCount?: true
    _all?: true
  }

  export type IntakeExportBatchAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeExportBatch to aggregate.
     */
    where?: IntakeExportBatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeExportBatches to fetch.
     */
    orderBy?: IntakeExportBatchOrderByWithRelationInput | IntakeExportBatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IntakeExportBatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeExportBatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeExportBatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned IntakeExportBatches
    **/
    _count?: true | IntakeExportBatchCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: IntakeExportBatchAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: IntakeExportBatchSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IntakeExportBatchMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IntakeExportBatchMaxAggregateInputType
  }

  export type GetIntakeExportBatchAggregateType<T extends IntakeExportBatchAggregateArgs> = {
        [P in keyof T & keyof AggregateIntakeExportBatch]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIntakeExportBatch[P]>
      : GetScalarType<T[P], AggregateIntakeExportBatch[P]>
  }




  export type IntakeExportBatchGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeExportBatchWhereInput
    orderBy?: IntakeExportBatchOrderByWithAggregationInput | IntakeExportBatchOrderByWithAggregationInput[]
    by: IntakeExportBatchScalarFieldEnum[] | IntakeExportBatchScalarFieldEnum
    having?: IntakeExportBatchScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IntakeExportBatchCountAggregateInputType | true
    _avg?: IntakeExportBatchAvgAggregateInputType
    _sum?: IntakeExportBatchSumAggregateInputType
    _min?: IntakeExportBatchMinAggregateInputType
    _max?: IntakeExportBatchMaxAggregateInputType
  }

  export type IntakeExportBatchGroupByOutputType = {
    id: string
    createdAt: Date
    rowCount: number
    _count: IntakeExportBatchCountAggregateOutputType | null
    _avg: IntakeExportBatchAvgAggregateOutputType | null
    _sum: IntakeExportBatchSumAggregateOutputType | null
    _min: IntakeExportBatchMinAggregateOutputType | null
    _max: IntakeExportBatchMaxAggregateOutputType | null
  }

  type GetIntakeExportBatchGroupByPayload<T extends IntakeExportBatchGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IntakeExportBatchGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IntakeExportBatchGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IntakeExportBatchGroupByOutputType[P]>
            : GetScalarType<T[P], IntakeExportBatchGroupByOutputType[P]>
        }
      >
    >


  export type IntakeExportBatchSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    rowCount?: boolean
    exports?: boolean | IntakeExportBatch$exportsArgs<ExtArgs>
    _count?: boolean | IntakeExportBatchCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["intakeExportBatch"]>

  export type IntakeExportBatchSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    rowCount?: boolean
  }, ExtArgs["result"]["intakeExportBatch"]>

  export type IntakeExportBatchSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    rowCount?: boolean
  }, ExtArgs["result"]["intakeExportBatch"]>

  export type IntakeExportBatchSelectScalar = {
    id?: boolean
    createdAt?: boolean
    rowCount?: boolean
  }

  export type IntakeExportBatchOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "rowCount", ExtArgs["result"]["intakeExportBatch"]>
  export type IntakeExportBatchInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exports?: boolean | IntakeExportBatch$exportsArgs<ExtArgs>
    _count?: boolean | IntakeExportBatchCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type IntakeExportBatchIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type IntakeExportBatchIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $IntakeExportBatchPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "IntakeExportBatch"
    objects: {
      exports: Prisma.$IntakeInvoiceExportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      rowCount: number
    }, ExtArgs["result"]["intakeExportBatch"]>
    composites: {}
  }

  type IntakeExportBatchGetPayload<S extends boolean | null | undefined | IntakeExportBatchDefaultArgs> = $Result.GetResult<Prisma.$IntakeExportBatchPayload, S>

  type IntakeExportBatchCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IntakeExportBatchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IntakeExportBatchCountAggregateInputType | true
    }

  export interface IntakeExportBatchDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['IntakeExportBatch'], meta: { name: 'IntakeExportBatch' } }
    /**
     * Find zero or one IntakeExportBatch that matches the filter.
     * @param {IntakeExportBatchFindUniqueArgs} args - Arguments to find a IntakeExportBatch
     * @example
     * // Get one IntakeExportBatch
     * const intakeExportBatch = await prisma.intakeExportBatch.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IntakeExportBatchFindUniqueArgs>(args: SelectSubset<T, IntakeExportBatchFindUniqueArgs<ExtArgs>>): Prisma__IntakeExportBatchClient<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one IntakeExportBatch that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IntakeExportBatchFindUniqueOrThrowArgs} args - Arguments to find a IntakeExportBatch
     * @example
     * // Get one IntakeExportBatch
     * const intakeExportBatch = await prisma.intakeExportBatch.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IntakeExportBatchFindUniqueOrThrowArgs>(args: SelectSubset<T, IntakeExportBatchFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IntakeExportBatchClient<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeExportBatch that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeExportBatchFindFirstArgs} args - Arguments to find a IntakeExportBatch
     * @example
     * // Get one IntakeExportBatch
     * const intakeExportBatch = await prisma.intakeExportBatch.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IntakeExportBatchFindFirstArgs>(args?: SelectSubset<T, IntakeExportBatchFindFirstArgs<ExtArgs>>): Prisma__IntakeExportBatchClient<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeExportBatch that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeExportBatchFindFirstOrThrowArgs} args - Arguments to find a IntakeExportBatch
     * @example
     * // Get one IntakeExportBatch
     * const intakeExportBatch = await prisma.intakeExportBatch.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IntakeExportBatchFindFirstOrThrowArgs>(args?: SelectSubset<T, IntakeExportBatchFindFirstOrThrowArgs<ExtArgs>>): Prisma__IntakeExportBatchClient<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more IntakeExportBatches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeExportBatchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all IntakeExportBatches
     * const intakeExportBatches = await prisma.intakeExportBatch.findMany()
     * 
     * // Get first 10 IntakeExportBatches
     * const intakeExportBatches = await prisma.intakeExportBatch.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const intakeExportBatchWithIdOnly = await prisma.intakeExportBatch.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IntakeExportBatchFindManyArgs>(args?: SelectSubset<T, IntakeExportBatchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a IntakeExportBatch.
     * @param {IntakeExportBatchCreateArgs} args - Arguments to create a IntakeExportBatch.
     * @example
     * // Create one IntakeExportBatch
     * const IntakeExportBatch = await prisma.intakeExportBatch.create({
     *   data: {
     *     // ... data to create a IntakeExportBatch
     *   }
     * })
     * 
     */
    create<T extends IntakeExportBatchCreateArgs>(args: SelectSubset<T, IntakeExportBatchCreateArgs<ExtArgs>>): Prisma__IntakeExportBatchClient<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many IntakeExportBatches.
     * @param {IntakeExportBatchCreateManyArgs} args - Arguments to create many IntakeExportBatches.
     * @example
     * // Create many IntakeExportBatches
     * const intakeExportBatch = await prisma.intakeExportBatch.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IntakeExportBatchCreateManyArgs>(args?: SelectSubset<T, IntakeExportBatchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many IntakeExportBatches and returns the data saved in the database.
     * @param {IntakeExportBatchCreateManyAndReturnArgs} args - Arguments to create many IntakeExportBatches.
     * @example
     * // Create many IntakeExportBatches
     * const intakeExportBatch = await prisma.intakeExportBatch.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many IntakeExportBatches and only return the `id`
     * const intakeExportBatchWithIdOnly = await prisma.intakeExportBatch.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IntakeExportBatchCreateManyAndReturnArgs>(args?: SelectSubset<T, IntakeExportBatchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a IntakeExportBatch.
     * @param {IntakeExportBatchDeleteArgs} args - Arguments to delete one IntakeExportBatch.
     * @example
     * // Delete one IntakeExportBatch
     * const IntakeExportBatch = await prisma.intakeExportBatch.delete({
     *   where: {
     *     // ... filter to delete one IntakeExportBatch
     *   }
     * })
     * 
     */
    delete<T extends IntakeExportBatchDeleteArgs>(args: SelectSubset<T, IntakeExportBatchDeleteArgs<ExtArgs>>): Prisma__IntakeExportBatchClient<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one IntakeExportBatch.
     * @param {IntakeExportBatchUpdateArgs} args - Arguments to update one IntakeExportBatch.
     * @example
     * // Update one IntakeExportBatch
     * const intakeExportBatch = await prisma.intakeExportBatch.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IntakeExportBatchUpdateArgs>(args: SelectSubset<T, IntakeExportBatchUpdateArgs<ExtArgs>>): Prisma__IntakeExportBatchClient<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more IntakeExportBatches.
     * @param {IntakeExportBatchDeleteManyArgs} args - Arguments to filter IntakeExportBatches to delete.
     * @example
     * // Delete a few IntakeExportBatches
     * const { count } = await prisma.intakeExportBatch.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IntakeExportBatchDeleteManyArgs>(args?: SelectSubset<T, IntakeExportBatchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeExportBatches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeExportBatchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many IntakeExportBatches
     * const intakeExportBatch = await prisma.intakeExportBatch.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IntakeExportBatchUpdateManyArgs>(args: SelectSubset<T, IntakeExportBatchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeExportBatches and returns the data updated in the database.
     * @param {IntakeExportBatchUpdateManyAndReturnArgs} args - Arguments to update many IntakeExportBatches.
     * @example
     * // Update many IntakeExportBatches
     * const intakeExportBatch = await prisma.intakeExportBatch.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more IntakeExportBatches and only return the `id`
     * const intakeExportBatchWithIdOnly = await prisma.intakeExportBatch.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends IntakeExportBatchUpdateManyAndReturnArgs>(args: SelectSubset<T, IntakeExportBatchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one IntakeExportBatch.
     * @param {IntakeExportBatchUpsertArgs} args - Arguments to update or create a IntakeExportBatch.
     * @example
     * // Update or create a IntakeExportBatch
     * const intakeExportBatch = await prisma.intakeExportBatch.upsert({
     *   create: {
     *     // ... data to create a IntakeExportBatch
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the IntakeExportBatch we want to update
     *   }
     * })
     */
    upsert<T extends IntakeExportBatchUpsertArgs>(args: SelectSubset<T, IntakeExportBatchUpsertArgs<ExtArgs>>): Prisma__IntakeExportBatchClient<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of IntakeExportBatches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeExportBatchCountArgs} args - Arguments to filter IntakeExportBatches to count.
     * @example
     * // Count the number of IntakeExportBatches
     * const count = await prisma.intakeExportBatch.count({
     *   where: {
     *     // ... the filter for the IntakeExportBatches we want to count
     *   }
     * })
    **/
    count<T extends IntakeExportBatchCountArgs>(
      args?: Subset<T, IntakeExportBatchCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IntakeExportBatchCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a IntakeExportBatch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeExportBatchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IntakeExportBatchAggregateArgs>(args: Subset<T, IntakeExportBatchAggregateArgs>): Prisma.PrismaPromise<GetIntakeExportBatchAggregateType<T>>

    /**
     * Group by IntakeExportBatch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeExportBatchGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IntakeExportBatchGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IntakeExportBatchGroupByArgs['orderBy'] }
        : { orderBy?: IntakeExportBatchGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IntakeExportBatchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIntakeExportBatchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the IntakeExportBatch model
   */
  readonly fields: IntakeExportBatchFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for IntakeExportBatch.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IntakeExportBatchClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    exports<T extends IntakeExportBatch$exportsArgs<ExtArgs> = {}>(args?: Subset<T, IntakeExportBatch$exportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the IntakeExportBatch model
   */
  interface IntakeExportBatchFieldRefs {
    readonly id: FieldRef<"IntakeExportBatch", 'String'>
    readonly createdAt: FieldRef<"IntakeExportBatch", 'DateTime'>
    readonly rowCount: FieldRef<"IntakeExportBatch", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * IntakeExportBatch findUnique
   */
  export type IntakeExportBatchFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
    /**
     * Filter, which IntakeExportBatch to fetch.
     */
    where: IntakeExportBatchWhereUniqueInput
  }

  /**
   * IntakeExportBatch findUniqueOrThrow
   */
  export type IntakeExportBatchFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
    /**
     * Filter, which IntakeExportBatch to fetch.
     */
    where: IntakeExportBatchWhereUniqueInput
  }

  /**
   * IntakeExportBatch findFirst
   */
  export type IntakeExportBatchFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
    /**
     * Filter, which IntakeExportBatch to fetch.
     */
    where?: IntakeExportBatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeExportBatches to fetch.
     */
    orderBy?: IntakeExportBatchOrderByWithRelationInput | IntakeExportBatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeExportBatches.
     */
    cursor?: IntakeExportBatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeExportBatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeExportBatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeExportBatches.
     */
    distinct?: IntakeExportBatchScalarFieldEnum | IntakeExportBatchScalarFieldEnum[]
  }

  /**
   * IntakeExportBatch findFirstOrThrow
   */
  export type IntakeExportBatchFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
    /**
     * Filter, which IntakeExportBatch to fetch.
     */
    where?: IntakeExportBatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeExportBatches to fetch.
     */
    orderBy?: IntakeExportBatchOrderByWithRelationInput | IntakeExportBatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeExportBatches.
     */
    cursor?: IntakeExportBatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeExportBatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeExportBatches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeExportBatches.
     */
    distinct?: IntakeExportBatchScalarFieldEnum | IntakeExportBatchScalarFieldEnum[]
  }

  /**
   * IntakeExportBatch findMany
   */
  export type IntakeExportBatchFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
    /**
     * Filter, which IntakeExportBatches to fetch.
     */
    where?: IntakeExportBatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeExportBatches to fetch.
     */
    orderBy?: IntakeExportBatchOrderByWithRelationInput | IntakeExportBatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing IntakeExportBatches.
     */
    cursor?: IntakeExportBatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeExportBatches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeExportBatches.
     */
    skip?: number
    distinct?: IntakeExportBatchScalarFieldEnum | IntakeExportBatchScalarFieldEnum[]
  }

  /**
   * IntakeExportBatch create
   */
  export type IntakeExportBatchCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
    /**
     * The data needed to create a IntakeExportBatch.
     */
    data: XOR<IntakeExportBatchCreateInput, IntakeExportBatchUncheckedCreateInput>
  }

  /**
   * IntakeExportBatch createMany
   */
  export type IntakeExportBatchCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many IntakeExportBatches.
     */
    data: IntakeExportBatchCreateManyInput | IntakeExportBatchCreateManyInput[]
  }

  /**
   * IntakeExportBatch createManyAndReturn
   */
  export type IntakeExportBatchCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * The data used to create many IntakeExportBatches.
     */
    data: IntakeExportBatchCreateManyInput | IntakeExportBatchCreateManyInput[]
  }

  /**
   * IntakeExportBatch update
   */
  export type IntakeExportBatchUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
    /**
     * The data needed to update a IntakeExportBatch.
     */
    data: XOR<IntakeExportBatchUpdateInput, IntakeExportBatchUncheckedUpdateInput>
    /**
     * Choose, which IntakeExportBatch to update.
     */
    where: IntakeExportBatchWhereUniqueInput
  }

  /**
   * IntakeExportBatch updateMany
   */
  export type IntakeExportBatchUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update IntakeExportBatches.
     */
    data: XOR<IntakeExportBatchUpdateManyMutationInput, IntakeExportBatchUncheckedUpdateManyInput>
    /**
     * Filter which IntakeExportBatches to update
     */
    where?: IntakeExportBatchWhereInput
    /**
     * Limit how many IntakeExportBatches to update.
     */
    limit?: number
  }

  /**
   * IntakeExportBatch updateManyAndReturn
   */
  export type IntakeExportBatchUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * The data used to update IntakeExportBatches.
     */
    data: XOR<IntakeExportBatchUpdateManyMutationInput, IntakeExportBatchUncheckedUpdateManyInput>
    /**
     * Filter which IntakeExportBatches to update
     */
    where?: IntakeExportBatchWhereInput
    /**
     * Limit how many IntakeExportBatches to update.
     */
    limit?: number
  }

  /**
   * IntakeExportBatch upsert
   */
  export type IntakeExportBatchUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
    /**
     * The filter to search for the IntakeExportBatch to update in case it exists.
     */
    where: IntakeExportBatchWhereUniqueInput
    /**
     * In case the IntakeExportBatch found by the `where` argument doesn't exist, create a new IntakeExportBatch with this data.
     */
    create: XOR<IntakeExportBatchCreateInput, IntakeExportBatchUncheckedCreateInput>
    /**
     * In case the IntakeExportBatch was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IntakeExportBatchUpdateInput, IntakeExportBatchUncheckedUpdateInput>
  }

  /**
   * IntakeExportBatch delete
   */
  export type IntakeExportBatchDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
    /**
     * Filter which IntakeExportBatch to delete.
     */
    where: IntakeExportBatchWhereUniqueInput
  }

  /**
   * IntakeExportBatch deleteMany
   */
  export type IntakeExportBatchDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeExportBatches to delete
     */
    where?: IntakeExportBatchWhereInput
    /**
     * Limit how many IntakeExportBatches to delete.
     */
    limit?: number
  }

  /**
   * IntakeExportBatch.exports
   */
  export type IntakeExportBatch$exportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    where?: IntakeInvoiceExportWhereInput
    orderBy?: IntakeInvoiceExportOrderByWithRelationInput | IntakeInvoiceExportOrderByWithRelationInput[]
    cursor?: IntakeInvoiceExportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IntakeInvoiceExportScalarFieldEnum | IntakeInvoiceExportScalarFieldEnum[]
  }

  /**
   * IntakeExportBatch without action
   */
  export type IntakeExportBatchDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeExportBatch
     */
    select?: IntakeExportBatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeExportBatch
     */
    omit?: IntakeExportBatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeExportBatchInclude<ExtArgs> | null
  }


  /**
   * Model IntakeInvoiceExport
   */

  export type AggregateIntakeInvoiceExport = {
    _count: IntakeInvoiceExportCountAggregateOutputType | null
    _min: IntakeInvoiceExportMinAggregateOutputType | null
    _max: IntakeInvoiceExportMaxAggregateOutputType | null
  }

  export type IntakeInvoiceExportMinAggregateOutputType = {
    id: string | null
    invoiceId: string | null
    batchId: string | null
    createdAt: Date | null
  }

  export type IntakeInvoiceExportMaxAggregateOutputType = {
    id: string | null
    invoiceId: string | null
    batchId: string | null
    createdAt: Date | null
  }

  export type IntakeInvoiceExportCountAggregateOutputType = {
    id: number
    invoiceId: number
    batchId: number
    createdAt: number
    _all: number
  }


  export type IntakeInvoiceExportMinAggregateInputType = {
    id?: true
    invoiceId?: true
    batchId?: true
    createdAt?: true
  }

  export type IntakeInvoiceExportMaxAggregateInputType = {
    id?: true
    invoiceId?: true
    batchId?: true
    createdAt?: true
  }

  export type IntakeInvoiceExportCountAggregateInputType = {
    id?: true
    invoiceId?: true
    batchId?: true
    createdAt?: true
    _all?: true
  }

  export type IntakeInvoiceExportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeInvoiceExport to aggregate.
     */
    where?: IntakeInvoiceExportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeInvoiceExports to fetch.
     */
    orderBy?: IntakeInvoiceExportOrderByWithRelationInput | IntakeInvoiceExportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IntakeInvoiceExportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeInvoiceExports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeInvoiceExports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned IntakeInvoiceExports
    **/
    _count?: true | IntakeInvoiceExportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IntakeInvoiceExportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IntakeInvoiceExportMaxAggregateInputType
  }

  export type GetIntakeInvoiceExportAggregateType<T extends IntakeInvoiceExportAggregateArgs> = {
        [P in keyof T & keyof AggregateIntakeInvoiceExport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIntakeInvoiceExport[P]>
      : GetScalarType<T[P], AggregateIntakeInvoiceExport[P]>
  }




  export type IntakeInvoiceExportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeInvoiceExportWhereInput
    orderBy?: IntakeInvoiceExportOrderByWithAggregationInput | IntakeInvoiceExportOrderByWithAggregationInput[]
    by: IntakeInvoiceExportScalarFieldEnum[] | IntakeInvoiceExportScalarFieldEnum
    having?: IntakeInvoiceExportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IntakeInvoiceExportCountAggregateInputType | true
    _min?: IntakeInvoiceExportMinAggregateInputType
    _max?: IntakeInvoiceExportMaxAggregateInputType
  }

  export type IntakeInvoiceExportGroupByOutputType = {
    id: string
    invoiceId: string
    batchId: string
    createdAt: Date
    _count: IntakeInvoiceExportCountAggregateOutputType | null
    _min: IntakeInvoiceExportMinAggregateOutputType | null
    _max: IntakeInvoiceExportMaxAggregateOutputType | null
  }

  type GetIntakeInvoiceExportGroupByPayload<T extends IntakeInvoiceExportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IntakeInvoiceExportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IntakeInvoiceExportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IntakeInvoiceExportGroupByOutputType[P]>
            : GetScalarType<T[P], IntakeInvoiceExportGroupByOutputType[P]>
        }
      >
    >


  export type IntakeInvoiceExportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoiceId?: boolean
    batchId?: boolean
    createdAt?: boolean
    invoice?: boolean | IntakeInvoiceDefaultArgs<ExtArgs>
    batch?: boolean | IntakeExportBatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["intakeInvoiceExport"]>

  export type IntakeInvoiceExportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoiceId?: boolean
    batchId?: boolean
    createdAt?: boolean
    invoice?: boolean | IntakeInvoiceDefaultArgs<ExtArgs>
    batch?: boolean | IntakeExportBatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["intakeInvoiceExport"]>

  export type IntakeInvoiceExportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoiceId?: boolean
    batchId?: boolean
    createdAt?: boolean
    invoice?: boolean | IntakeInvoiceDefaultArgs<ExtArgs>
    batch?: boolean | IntakeExportBatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["intakeInvoiceExport"]>

  export type IntakeInvoiceExportSelectScalar = {
    id?: boolean
    invoiceId?: boolean
    batchId?: boolean
    createdAt?: boolean
  }

  export type IntakeInvoiceExportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "invoiceId" | "batchId" | "createdAt", ExtArgs["result"]["intakeInvoiceExport"]>
  export type IntakeInvoiceExportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | IntakeInvoiceDefaultArgs<ExtArgs>
    batch?: boolean | IntakeExportBatchDefaultArgs<ExtArgs>
  }
  export type IntakeInvoiceExportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | IntakeInvoiceDefaultArgs<ExtArgs>
    batch?: boolean | IntakeExportBatchDefaultArgs<ExtArgs>
  }
  export type IntakeInvoiceExportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | IntakeInvoiceDefaultArgs<ExtArgs>
    batch?: boolean | IntakeExportBatchDefaultArgs<ExtArgs>
  }

  export type $IntakeInvoiceExportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "IntakeInvoiceExport"
    objects: {
      invoice: Prisma.$IntakeInvoicePayload<ExtArgs>
      batch: Prisma.$IntakeExportBatchPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      invoiceId: string
      batchId: string
      createdAt: Date
    }, ExtArgs["result"]["intakeInvoiceExport"]>
    composites: {}
  }

  type IntakeInvoiceExportGetPayload<S extends boolean | null | undefined | IntakeInvoiceExportDefaultArgs> = $Result.GetResult<Prisma.$IntakeInvoiceExportPayload, S>

  type IntakeInvoiceExportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IntakeInvoiceExportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IntakeInvoiceExportCountAggregateInputType | true
    }

  export interface IntakeInvoiceExportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['IntakeInvoiceExport'], meta: { name: 'IntakeInvoiceExport' } }
    /**
     * Find zero or one IntakeInvoiceExport that matches the filter.
     * @param {IntakeInvoiceExportFindUniqueArgs} args - Arguments to find a IntakeInvoiceExport
     * @example
     * // Get one IntakeInvoiceExport
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IntakeInvoiceExportFindUniqueArgs>(args: SelectSubset<T, IntakeInvoiceExportFindUniqueArgs<ExtArgs>>): Prisma__IntakeInvoiceExportClient<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one IntakeInvoiceExport that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IntakeInvoiceExportFindUniqueOrThrowArgs} args - Arguments to find a IntakeInvoiceExport
     * @example
     * // Get one IntakeInvoiceExport
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IntakeInvoiceExportFindUniqueOrThrowArgs>(args: SelectSubset<T, IntakeInvoiceExportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IntakeInvoiceExportClient<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeInvoiceExport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceExportFindFirstArgs} args - Arguments to find a IntakeInvoiceExport
     * @example
     * // Get one IntakeInvoiceExport
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IntakeInvoiceExportFindFirstArgs>(args?: SelectSubset<T, IntakeInvoiceExportFindFirstArgs<ExtArgs>>): Prisma__IntakeInvoiceExportClient<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeInvoiceExport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceExportFindFirstOrThrowArgs} args - Arguments to find a IntakeInvoiceExport
     * @example
     * // Get one IntakeInvoiceExport
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IntakeInvoiceExportFindFirstOrThrowArgs>(args?: SelectSubset<T, IntakeInvoiceExportFindFirstOrThrowArgs<ExtArgs>>): Prisma__IntakeInvoiceExportClient<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more IntakeInvoiceExports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceExportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all IntakeInvoiceExports
     * const intakeInvoiceExports = await prisma.intakeInvoiceExport.findMany()
     * 
     * // Get first 10 IntakeInvoiceExports
     * const intakeInvoiceExports = await prisma.intakeInvoiceExport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const intakeInvoiceExportWithIdOnly = await prisma.intakeInvoiceExport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IntakeInvoiceExportFindManyArgs>(args?: SelectSubset<T, IntakeInvoiceExportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a IntakeInvoiceExport.
     * @param {IntakeInvoiceExportCreateArgs} args - Arguments to create a IntakeInvoiceExport.
     * @example
     * // Create one IntakeInvoiceExport
     * const IntakeInvoiceExport = await prisma.intakeInvoiceExport.create({
     *   data: {
     *     // ... data to create a IntakeInvoiceExport
     *   }
     * })
     * 
     */
    create<T extends IntakeInvoiceExportCreateArgs>(args: SelectSubset<T, IntakeInvoiceExportCreateArgs<ExtArgs>>): Prisma__IntakeInvoiceExportClient<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many IntakeInvoiceExports.
     * @param {IntakeInvoiceExportCreateManyArgs} args - Arguments to create many IntakeInvoiceExports.
     * @example
     * // Create many IntakeInvoiceExports
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IntakeInvoiceExportCreateManyArgs>(args?: SelectSubset<T, IntakeInvoiceExportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many IntakeInvoiceExports and returns the data saved in the database.
     * @param {IntakeInvoiceExportCreateManyAndReturnArgs} args - Arguments to create many IntakeInvoiceExports.
     * @example
     * // Create many IntakeInvoiceExports
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many IntakeInvoiceExports and only return the `id`
     * const intakeInvoiceExportWithIdOnly = await prisma.intakeInvoiceExport.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IntakeInvoiceExportCreateManyAndReturnArgs>(args?: SelectSubset<T, IntakeInvoiceExportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a IntakeInvoiceExport.
     * @param {IntakeInvoiceExportDeleteArgs} args - Arguments to delete one IntakeInvoiceExport.
     * @example
     * // Delete one IntakeInvoiceExport
     * const IntakeInvoiceExport = await prisma.intakeInvoiceExport.delete({
     *   where: {
     *     // ... filter to delete one IntakeInvoiceExport
     *   }
     * })
     * 
     */
    delete<T extends IntakeInvoiceExportDeleteArgs>(args: SelectSubset<T, IntakeInvoiceExportDeleteArgs<ExtArgs>>): Prisma__IntakeInvoiceExportClient<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one IntakeInvoiceExport.
     * @param {IntakeInvoiceExportUpdateArgs} args - Arguments to update one IntakeInvoiceExport.
     * @example
     * // Update one IntakeInvoiceExport
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IntakeInvoiceExportUpdateArgs>(args: SelectSubset<T, IntakeInvoiceExportUpdateArgs<ExtArgs>>): Prisma__IntakeInvoiceExportClient<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more IntakeInvoiceExports.
     * @param {IntakeInvoiceExportDeleteManyArgs} args - Arguments to filter IntakeInvoiceExports to delete.
     * @example
     * // Delete a few IntakeInvoiceExports
     * const { count } = await prisma.intakeInvoiceExport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IntakeInvoiceExportDeleteManyArgs>(args?: SelectSubset<T, IntakeInvoiceExportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeInvoiceExports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceExportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many IntakeInvoiceExports
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IntakeInvoiceExportUpdateManyArgs>(args: SelectSubset<T, IntakeInvoiceExportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeInvoiceExports and returns the data updated in the database.
     * @param {IntakeInvoiceExportUpdateManyAndReturnArgs} args - Arguments to update many IntakeInvoiceExports.
     * @example
     * // Update many IntakeInvoiceExports
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more IntakeInvoiceExports and only return the `id`
     * const intakeInvoiceExportWithIdOnly = await prisma.intakeInvoiceExport.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends IntakeInvoiceExportUpdateManyAndReturnArgs>(args: SelectSubset<T, IntakeInvoiceExportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one IntakeInvoiceExport.
     * @param {IntakeInvoiceExportUpsertArgs} args - Arguments to update or create a IntakeInvoiceExport.
     * @example
     * // Update or create a IntakeInvoiceExport
     * const intakeInvoiceExport = await prisma.intakeInvoiceExport.upsert({
     *   create: {
     *     // ... data to create a IntakeInvoiceExport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the IntakeInvoiceExport we want to update
     *   }
     * })
     */
    upsert<T extends IntakeInvoiceExportUpsertArgs>(args: SelectSubset<T, IntakeInvoiceExportUpsertArgs<ExtArgs>>): Prisma__IntakeInvoiceExportClient<$Result.GetResult<Prisma.$IntakeInvoiceExportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of IntakeInvoiceExports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceExportCountArgs} args - Arguments to filter IntakeInvoiceExports to count.
     * @example
     * // Count the number of IntakeInvoiceExports
     * const count = await prisma.intakeInvoiceExport.count({
     *   where: {
     *     // ... the filter for the IntakeInvoiceExports we want to count
     *   }
     * })
    **/
    count<T extends IntakeInvoiceExportCountArgs>(
      args?: Subset<T, IntakeInvoiceExportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IntakeInvoiceExportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a IntakeInvoiceExport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceExportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IntakeInvoiceExportAggregateArgs>(args: Subset<T, IntakeInvoiceExportAggregateArgs>): Prisma.PrismaPromise<GetIntakeInvoiceExportAggregateType<T>>

    /**
     * Group by IntakeInvoiceExport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeInvoiceExportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IntakeInvoiceExportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IntakeInvoiceExportGroupByArgs['orderBy'] }
        : { orderBy?: IntakeInvoiceExportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IntakeInvoiceExportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIntakeInvoiceExportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the IntakeInvoiceExport model
   */
  readonly fields: IntakeInvoiceExportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for IntakeInvoiceExport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IntakeInvoiceExportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    invoice<T extends IntakeInvoiceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IntakeInvoiceDefaultArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    batch<T extends IntakeExportBatchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IntakeExportBatchDefaultArgs<ExtArgs>>): Prisma__IntakeExportBatchClient<$Result.GetResult<Prisma.$IntakeExportBatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the IntakeInvoiceExport model
   */
  interface IntakeInvoiceExportFieldRefs {
    readonly id: FieldRef<"IntakeInvoiceExport", 'String'>
    readonly invoiceId: FieldRef<"IntakeInvoiceExport", 'String'>
    readonly batchId: FieldRef<"IntakeInvoiceExport", 'String'>
    readonly createdAt: FieldRef<"IntakeInvoiceExport", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * IntakeInvoiceExport findUnique
   */
  export type IntakeInvoiceExportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoiceExport to fetch.
     */
    where: IntakeInvoiceExportWhereUniqueInput
  }

  /**
   * IntakeInvoiceExport findUniqueOrThrow
   */
  export type IntakeInvoiceExportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoiceExport to fetch.
     */
    where: IntakeInvoiceExportWhereUniqueInput
  }

  /**
   * IntakeInvoiceExport findFirst
   */
  export type IntakeInvoiceExportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoiceExport to fetch.
     */
    where?: IntakeInvoiceExportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeInvoiceExports to fetch.
     */
    orderBy?: IntakeInvoiceExportOrderByWithRelationInput | IntakeInvoiceExportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeInvoiceExports.
     */
    cursor?: IntakeInvoiceExportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeInvoiceExports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeInvoiceExports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeInvoiceExports.
     */
    distinct?: IntakeInvoiceExportScalarFieldEnum | IntakeInvoiceExportScalarFieldEnum[]
  }

  /**
   * IntakeInvoiceExport findFirstOrThrow
   */
  export type IntakeInvoiceExportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoiceExport to fetch.
     */
    where?: IntakeInvoiceExportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeInvoiceExports to fetch.
     */
    orderBy?: IntakeInvoiceExportOrderByWithRelationInput | IntakeInvoiceExportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeInvoiceExports.
     */
    cursor?: IntakeInvoiceExportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeInvoiceExports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeInvoiceExports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeInvoiceExports.
     */
    distinct?: IntakeInvoiceExportScalarFieldEnum | IntakeInvoiceExportScalarFieldEnum[]
  }

  /**
   * IntakeInvoiceExport findMany
   */
  export type IntakeInvoiceExportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    /**
     * Filter, which IntakeInvoiceExports to fetch.
     */
    where?: IntakeInvoiceExportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeInvoiceExports to fetch.
     */
    orderBy?: IntakeInvoiceExportOrderByWithRelationInput | IntakeInvoiceExportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing IntakeInvoiceExports.
     */
    cursor?: IntakeInvoiceExportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeInvoiceExports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeInvoiceExports.
     */
    skip?: number
    distinct?: IntakeInvoiceExportScalarFieldEnum | IntakeInvoiceExportScalarFieldEnum[]
  }

  /**
   * IntakeInvoiceExport create
   */
  export type IntakeInvoiceExportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    /**
     * The data needed to create a IntakeInvoiceExport.
     */
    data: XOR<IntakeInvoiceExportCreateInput, IntakeInvoiceExportUncheckedCreateInput>
  }

  /**
   * IntakeInvoiceExport createMany
   */
  export type IntakeInvoiceExportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many IntakeInvoiceExports.
     */
    data: IntakeInvoiceExportCreateManyInput | IntakeInvoiceExportCreateManyInput[]
  }

  /**
   * IntakeInvoiceExport createManyAndReturn
   */
  export type IntakeInvoiceExportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * The data used to create many IntakeInvoiceExports.
     */
    data: IntakeInvoiceExportCreateManyInput | IntakeInvoiceExportCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * IntakeInvoiceExport update
   */
  export type IntakeInvoiceExportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    /**
     * The data needed to update a IntakeInvoiceExport.
     */
    data: XOR<IntakeInvoiceExportUpdateInput, IntakeInvoiceExportUncheckedUpdateInput>
    /**
     * Choose, which IntakeInvoiceExport to update.
     */
    where: IntakeInvoiceExportWhereUniqueInput
  }

  /**
   * IntakeInvoiceExport updateMany
   */
  export type IntakeInvoiceExportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update IntakeInvoiceExports.
     */
    data: XOR<IntakeInvoiceExportUpdateManyMutationInput, IntakeInvoiceExportUncheckedUpdateManyInput>
    /**
     * Filter which IntakeInvoiceExports to update
     */
    where?: IntakeInvoiceExportWhereInput
    /**
     * Limit how many IntakeInvoiceExports to update.
     */
    limit?: number
  }

  /**
   * IntakeInvoiceExport updateManyAndReturn
   */
  export type IntakeInvoiceExportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * The data used to update IntakeInvoiceExports.
     */
    data: XOR<IntakeInvoiceExportUpdateManyMutationInput, IntakeInvoiceExportUncheckedUpdateManyInput>
    /**
     * Filter which IntakeInvoiceExports to update
     */
    where?: IntakeInvoiceExportWhereInput
    /**
     * Limit how many IntakeInvoiceExports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * IntakeInvoiceExport upsert
   */
  export type IntakeInvoiceExportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    /**
     * The filter to search for the IntakeInvoiceExport to update in case it exists.
     */
    where: IntakeInvoiceExportWhereUniqueInput
    /**
     * In case the IntakeInvoiceExport found by the `where` argument doesn't exist, create a new IntakeInvoiceExport with this data.
     */
    create: XOR<IntakeInvoiceExportCreateInput, IntakeInvoiceExportUncheckedCreateInput>
    /**
     * In case the IntakeInvoiceExport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IntakeInvoiceExportUpdateInput, IntakeInvoiceExportUncheckedUpdateInput>
  }

  /**
   * IntakeInvoiceExport delete
   */
  export type IntakeInvoiceExportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
    /**
     * Filter which IntakeInvoiceExport to delete.
     */
    where: IntakeInvoiceExportWhereUniqueInput
  }

  /**
   * IntakeInvoiceExport deleteMany
   */
  export type IntakeInvoiceExportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeInvoiceExports to delete
     */
    where?: IntakeInvoiceExportWhereInput
    /**
     * Limit how many IntakeInvoiceExports to delete.
     */
    limit?: number
  }

  /**
   * IntakeInvoiceExport without action
   */
  export type IntakeInvoiceExportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoiceExport
     */
    select?: IntakeInvoiceExportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoiceExport
     */
    omit?: IntakeInvoiceExportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceExportInclude<ExtArgs> | null
  }


  /**
   * Model IntakeAuditLog
   */

  export type AggregateIntakeAuditLog = {
    _count: IntakeAuditLogCountAggregateOutputType | null
    _min: IntakeAuditLogMinAggregateOutputType | null
    _max: IntakeAuditLogMaxAggregateOutputType | null
  }

  export type IntakeAuditLogMinAggregateOutputType = {
    id: string | null
    invoiceId: string | null
    actor: string | null
    action: string | null
    field: string | null
    oldValue: string | null
    newValue: string | null
    createdAt: Date | null
  }

  export type IntakeAuditLogMaxAggregateOutputType = {
    id: string | null
    invoiceId: string | null
    actor: string | null
    action: string | null
    field: string | null
    oldValue: string | null
    newValue: string | null
    createdAt: Date | null
  }

  export type IntakeAuditLogCountAggregateOutputType = {
    id: number
    invoiceId: number
    actor: number
    action: number
    field: number
    oldValue: number
    newValue: number
    createdAt: number
    _all: number
  }


  export type IntakeAuditLogMinAggregateInputType = {
    id?: true
    invoiceId?: true
    actor?: true
    action?: true
    field?: true
    oldValue?: true
    newValue?: true
    createdAt?: true
  }

  export type IntakeAuditLogMaxAggregateInputType = {
    id?: true
    invoiceId?: true
    actor?: true
    action?: true
    field?: true
    oldValue?: true
    newValue?: true
    createdAt?: true
  }

  export type IntakeAuditLogCountAggregateInputType = {
    id?: true
    invoiceId?: true
    actor?: true
    action?: true
    field?: true
    oldValue?: true
    newValue?: true
    createdAt?: true
    _all?: true
  }

  export type IntakeAuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeAuditLog to aggregate.
     */
    where?: IntakeAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeAuditLogs to fetch.
     */
    orderBy?: IntakeAuditLogOrderByWithRelationInput | IntakeAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IntakeAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeAuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned IntakeAuditLogs
    **/
    _count?: true | IntakeAuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IntakeAuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IntakeAuditLogMaxAggregateInputType
  }

  export type GetIntakeAuditLogAggregateType<T extends IntakeAuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateIntakeAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIntakeAuditLog[P]>
      : GetScalarType<T[P], AggregateIntakeAuditLog[P]>
  }




  export type IntakeAuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeAuditLogWhereInput
    orderBy?: IntakeAuditLogOrderByWithAggregationInput | IntakeAuditLogOrderByWithAggregationInput[]
    by: IntakeAuditLogScalarFieldEnum[] | IntakeAuditLogScalarFieldEnum
    having?: IntakeAuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IntakeAuditLogCountAggregateInputType | true
    _min?: IntakeAuditLogMinAggregateInputType
    _max?: IntakeAuditLogMaxAggregateInputType
  }

  export type IntakeAuditLogGroupByOutputType = {
    id: string
    invoiceId: string | null
    actor: string
    action: string
    field: string | null
    oldValue: string | null
    newValue: string | null
    createdAt: Date
    _count: IntakeAuditLogCountAggregateOutputType | null
    _min: IntakeAuditLogMinAggregateOutputType | null
    _max: IntakeAuditLogMaxAggregateOutputType | null
  }

  type GetIntakeAuditLogGroupByPayload<T extends IntakeAuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IntakeAuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IntakeAuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IntakeAuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], IntakeAuditLogGroupByOutputType[P]>
        }
      >
    >


  export type IntakeAuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoiceId?: boolean
    actor?: boolean
    action?: boolean
    field?: boolean
    oldValue?: boolean
    newValue?: boolean
    createdAt?: boolean
    invoice?: boolean | IntakeAuditLog$invoiceArgs<ExtArgs>
  }, ExtArgs["result"]["intakeAuditLog"]>

  export type IntakeAuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoiceId?: boolean
    actor?: boolean
    action?: boolean
    field?: boolean
    oldValue?: boolean
    newValue?: boolean
    createdAt?: boolean
    invoice?: boolean | IntakeAuditLog$invoiceArgs<ExtArgs>
  }, ExtArgs["result"]["intakeAuditLog"]>

  export type IntakeAuditLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoiceId?: boolean
    actor?: boolean
    action?: boolean
    field?: boolean
    oldValue?: boolean
    newValue?: boolean
    createdAt?: boolean
    invoice?: boolean | IntakeAuditLog$invoiceArgs<ExtArgs>
  }, ExtArgs["result"]["intakeAuditLog"]>

  export type IntakeAuditLogSelectScalar = {
    id?: boolean
    invoiceId?: boolean
    actor?: boolean
    action?: boolean
    field?: boolean
    oldValue?: boolean
    newValue?: boolean
    createdAt?: boolean
  }

  export type IntakeAuditLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "invoiceId" | "actor" | "action" | "field" | "oldValue" | "newValue" | "createdAt", ExtArgs["result"]["intakeAuditLog"]>
  export type IntakeAuditLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | IntakeAuditLog$invoiceArgs<ExtArgs>
  }
  export type IntakeAuditLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | IntakeAuditLog$invoiceArgs<ExtArgs>
  }
  export type IntakeAuditLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | IntakeAuditLog$invoiceArgs<ExtArgs>
  }

  export type $IntakeAuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "IntakeAuditLog"
    objects: {
      invoice: Prisma.$IntakeInvoicePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      invoiceId: string | null
      actor: string
      action: string
      field: string | null
      oldValue: string | null
      newValue: string | null
      createdAt: Date
    }, ExtArgs["result"]["intakeAuditLog"]>
    composites: {}
  }

  type IntakeAuditLogGetPayload<S extends boolean | null | undefined | IntakeAuditLogDefaultArgs> = $Result.GetResult<Prisma.$IntakeAuditLogPayload, S>

  type IntakeAuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IntakeAuditLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IntakeAuditLogCountAggregateInputType | true
    }

  export interface IntakeAuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['IntakeAuditLog'], meta: { name: 'IntakeAuditLog' } }
    /**
     * Find zero or one IntakeAuditLog that matches the filter.
     * @param {IntakeAuditLogFindUniqueArgs} args - Arguments to find a IntakeAuditLog
     * @example
     * // Get one IntakeAuditLog
     * const intakeAuditLog = await prisma.intakeAuditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IntakeAuditLogFindUniqueArgs>(args: SelectSubset<T, IntakeAuditLogFindUniqueArgs<ExtArgs>>): Prisma__IntakeAuditLogClient<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one IntakeAuditLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IntakeAuditLogFindUniqueOrThrowArgs} args - Arguments to find a IntakeAuditLog
     * @example
     * // Get one IntakeAuditLog
     * const intakeAuditLog = await prisma.intakeAuditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IntakeAuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, IntakeAuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IntakeAuditLogClient<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeAuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeAuditLogFindFirstArgs} args - Arguments to find a IntakeAuditLog
     * @example
     * // Get one IntakeAuditLog
     * const intakeAuditLog = await prisma.intakeAuditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IntakeAuditLogFindFirstArgs>(args?: SelectSubset<T, IntakeAuditLogFindFirstArgs<ExtArgs>>): Prisma__IntakeAuditLogClient<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeAuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeAuditLogFindFirstOrThrowArgs} args - Arguments to find a IntakeAuditLog
     * @example
     * // Get one IntakeAuditLog
     * const intakeAuditLog = await prisma.intakeAuditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IntakeAuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, IntakeAuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__IntakeAuditLogClient<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more IntakeAuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeAuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all IntakeAuditLogs
     * const intakeAuditLogs = await prisma.intakeAuditLog.findMany()
     * 
     * // Get first 10 IntakeAuditLogs
     * const intakeAuditLogs = await prisma.intakeAuditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const intakeAuditLogWithIdOnly = await prisma.intakeAuditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IntakeAuditLogFindManyArgs>(args?: SelectSubset<T, IntakeAuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a IntakeAuditLog.
     * @param {IntakeAuditLogCreateArgs} args - Arguments to create a IntakeAuditLog.
     * @example
     * // Create one IntakeAuditLog
     * const IntakeAuditLog = await prisma.intakeAuditLog.create({
     *   data: {
     *     // ... data to create a IntakeAuditLog
     *   }
     * })
     * 
     */
    create<T extends IntakeAuditLogCreateArgs>(args: SelectSubset<T, IntakeAuditLogCreateArgs<ExtArgs>>): Prisma__IntakeAuditLogClient<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many IntakeAuditLogs.
     * @param {IntakeAuditLogCreateManyArgs} args - Arguments to create many IntakeAuditLogs.
     * @example
     * // Create many IntakeAuditLogs
     * const intakeAuditLog = await prisma.intakeAuditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IntakeAuditLogCreateManyArgs>(args?: SelectSubset<T, IntakeAuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many IntakeAuditLogs and returns the data saved in the database.
     * @param {IntakeAuditLogCreateManyAndReturnArgs} args - Arguments to create many IntakeAuditLogs.
     * @example
     * // Create many IntakeAuditLogs
     * const intakeAuditLog = await prisma.intakeAuditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many IntakeAuditLogs and only return the `id`
     * const intakeAuditLogWithIdOnly = await prisma.intakeAuditLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IntakeAuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, IntakeAuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a IntakeAuditLog.
     * @param {IntakeAuditLogDeleteArgs} args - Arguments to delete one IntakeAuditLog.
     * @example
     * // Delete one IntakeAuditLog
     * const IntakeAuditLog = await prisma.intakeAuditLog.delete({
     *   where: {
     *     // ... filter to delete one IntakeAuditLog
     *   }
     * })
     * 
     */
    delete<T extends IntakeAuditLogDeleteArgs>(args: SelectSubset<T, IntakeAuditLogDeleteArgs<ExtArgs>>): Prisma__IntakeAuditLogClient<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one IntakeAuditLog.
     * @param {IntakeAuditLogUpdateArgs} args - Arguments to update one IntakeAuditLog.
     * @example
     * // Update one IntakeAuditLog
     * const intakeAuditLog = await prisma.intakeAuditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IntakeAuditLogUpdateArgs>(args: SelectSubset<T, IntakeAuditLogUpdateArgs<ExtArgs>>): Prisma__IntakeAuditLogClient<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more IntakeAuditLogs.
     * @param {IntakeAuditLogDeleteManyArgs} args - Arguments to filter IntakeAuditLogs to delete.
     * @example
     * // Delete a few IntakeAuditLogs
     * const { count } = await prisma.intakeAuditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IntakeAuditLogDeleteManyArgs>(args?: SelectSubset<T, IntakeAuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeAuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeAuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many IntakeAuditLogs
     * const intakeAuditLog = await prisma.intakeAuditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IntakeAuditLogUpdateManyArgs>(args: SelectSubset<T, IntakeAuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeAuditLogs and returns the data updated in the database.
     * @param {IntakeAuditLogUpdateManyAndReturnArgs} args - Arguments to update many IntakeAuditLogs.
     * @example
     * // Update many IntakeAuditLogs
     * const intakeAuditLog = await prisma.intakeAuditLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more IntakeAuditLogs and only return the `id`
     * const intakeAuditLogWithIdOnly = await prisma.intakeAuditLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends IntakeAuditLogUpdateManyAndReturnArgs>(args: SelectSubset<T, IntakeAuditLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one IntakeAuditLog.
     * @param {IntakeAuditLogUpsertArgs} args - Arguments to update or create a IntakeAuditLog.
     * @example
     * // Update or create a IntakeAuditLog
     * const intakeAuditLog = await prisma.intakeAuditLog.upsert({
     *   create: {
     *     // ... data to create a IntakeAuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the IntakeAuditLog we want to update
     *   }
     * })
     */
    upsert<T extends IntakeAuditLogUpsertArgs>(args: SelectSubset<T, IntakeAuditLogUpsertArgs<ExtArgs>>): Prisma__IntakeAuditLogClient<$Result.GetResult<Prisma.$IntakeAuditLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of IntakeAuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeAuditLogCountArgs} args - Arguments to filter IntakeAuditLogs to count.
     * @example
     * // Count the number of IntakeAuditLogs
     * const count = await prisma.intakeAuditLog.count({
     *   where: {
     *     // ... the filter for the IntakeAuditLogs we want to count
     *   }
     * })
    **/
    count<T extends IntakeAuditLogCountArgs>(
      args?: Subset<T, IntakeAuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IntakeAuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a IntakeAuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeAuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IntakeAuditLogAggregateArgs>(args: Subset<T, IntakeAuditLogAggregateArgs>): Prisma.PrismaPromise<GetIntakeAuditLogAggregateType<T>>

    /**
     * Group by IntakeAuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeAuditLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IntakeAuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IntakeAuditLogGroupByArgs['orderBy'] }
        : { orderBy?: IntakeAuditLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IntakeAuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIntakeAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the IntakeAuditLog model
   */
  readonly fields: IntakeAuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for IntakeAuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IntakeAuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    invoice<T extends IntakeAuditLog$invoiceArgs<ExtArgs> = {}>(args?: Subset<T, IntakeAuditLog$invoiceArgs<ExtArgs>>): Prisma__IntakeInvoiceClient<$Result.GetResult<Prisma.$IntakeInvoicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the IntakeAuditLog model
   */
  interface IntakeAuditLogFieldRefs {
    readonly id: FieldRef<"IntakeAuditLog", 'String'>
    readonly invoiceId: FieldRef<"IntakeAuditLog", 'String'>
    readonly actor: FieldRef<"IntakeAuditLog", 'String'>
    readonly action: FieldRef<"IntakeAuditLog", 'String'>
    readonly field: FieldRef<"IntakeAuditLog", 'String'>
    readonly oldValue: FieldRef<"IntakeAuditLog", 'String'>
    readonly newValue: FieldRef<"IntakeAuditLog", 'String'>
    readonly createdAt: FieldRef<"IntakeAuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * IntakeAuditLog findUnique
   */
  export type IntakeAuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which IntakeAuditLog to fetch.
     */
    where: IntakeAuditLogWhereUniqueInput
  }

  /**
   * IntakeAuditLog findUniqueOrThrow
   */
  export type IntakeAuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which IntakeAuditLog to fetch.
     */
    where: IntakeAuditLogWhereUniqueInput
  }

  /**
   * IntakeAuditLog findFirst
   */
  export type IntakeAuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which IntakeAuditLog to fetch.
     */
    where?: IntakeAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeAuditLogs to fetch.
     */
    orderBy?: IntakeAuditLogOrderByWithRelationInput | IntakeAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeAuditLogs.
     */
    cursor?: IntakeAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeAuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeAuditLogs.
     */
    distinct?: IntakeAuditLogScalarFieldEnum | IntakeAuditLogScalarFieldEnum[]
  }

  /**
   * IntakeAuditLog findFirstOrThrow
   */
  export type IntakeAuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which IntakeAuditLog to fetch.
     */
    where?: IntakeAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeAuditLogs to fetch.
     */
    orderBy?: IntakeAuditLogOrderByWithRelationInput | IntakeAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeAuditLogs.
     */
    cursor?: IntakeAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeAuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeAuditLogs.
     */
    distinct?: IntakeAuditLogScalarFieldEnum | IntakeAuditLogScalarFieldEnum[]
  }

  /**
   * IntakeAuditLog findMany
   */
  export type IntakeAuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which IntakeAuditLogs to fetch.
     */
    where?: IntakeAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeAuditLogs to fetch.
     */
    orderBy?: IntakeAuditLogOrderByWithRelationInput | IntakeAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing IntakeAuditLogs.
     */
    cursor?: IntakeAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeAuditLogs.
     */
    skip?: number
    distinct?: IntakeAuditLogScalarFieldEnum | IntakeAuditLogScalarFieldEnum[]
  }

  /**
   * IntakeAuditLog create
   */
  export type IntakeAuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    /**
     * The data needed to create a IntakeAuditLog.
     */
    data: XOR<IntakeAuditLogCreateInput, IntakeAuditLogUncheckedCreateInput>
  }

  /**
   * IntakeAuditLog createMany
   */
  export type IntakeAuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many IntakeAuditLogs.
     */
    data: IntakeAuditLogCreateManyInput | IntakeAuditLogCreateManyInput[]
  }

  /**
   * IntakeAuditLog createManyAndReturn
   */
  export type IntakeAuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * The data used to create many IntakeAuditLogs.
     */
    data: IntakeAuditLogCreateManyInput | IntakeAuditLogCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * IntakeAuditLog update
   */
  export type IntakeAuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    /**
     * The data needed to update a IntakeAuditLog.
     */
    data: XOR<IntakeAuditLogUpdateInput, IntakeAuditLogUncheckedUpdateInput>
    /**
     * Choose, which IntakeAuditLog to update.
     */
    where: IntakeAuditLogWhereUniqueInput
  }

  /**
   * IntakeAuditLog updateMany
   */
  export type IntakeAuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update IntakeAuditLogs.
     */
    data: XOR<IntakeAuditLogUpdateManyMutationInput, IntakeAuditLogUncheckedUpdateManyInput>
    /**
     * Filter which IntakeAuditLogs to update
     */
    where?: IntakeAuditLogWhereInput
    /**
     * Limit how many IntakeAuditLogs to update.
     */
    limit?: number
  }

  /**
   * IntakeAuditLog updateManyAndReturn
   */
  export type IntakeAuditLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * The data used to update IntakeAuditLogs.
     */
    data: XOR<IntakeAuditLogUpdateManyMutationInput, IntakeAuditLogUncheckedUpdateManyInput>
    /**
     * Filter which IntakeAuditLogs to update
     */
    where?: IntakeAuditLogWhereInput
    /**
     * Limit how many IntakeAuditLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * IntakeAuditLog upsert
   */
  export type IntakeAuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    /**
     * The filter to search for the IntakeAuditLog to update in case it exists.
     */
    where: IntakeAuditLogWhereUniqueInput
    /**
     * In case the IntakeAuditLog found by the `where` argument doesn't exist, create a new IntakeAuditLog with this data.
     */
    create: XOR<IntakeAuditLogCreateInput, IntakeAuditLogUncheckedCreateInput>
    /**
     * In case the IntakeAuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IntakeAuditLogUpdateInput, IntakeAuditLogUncheckedUpdateInput>
  }

  /**
   * IntakeAuditLog delete
   */
  export type IntakeAuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
    /**
     * Filter which IntakeAuditLog to delete.
     */
    where: IntakeAuditLogWhereUniqueInput
  }

  /**
   * IntakeAuditLog deleteMany
   */
  export type IntakeAuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeAuditLogs to delete
     */
    where?: IntakeAuditLogWhereInput
    /**
     * Limit how many IntakeAuditLogs to delete.
     */
    limit?: number
  }

  /**
   * IntakeAuditLog.invoice
   */
  export type IntakeAuditLog$invoiceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeInvoice
     */
    select?: IntakeInvoiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeInvoice
     */
    omit?: IntakeInvoiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeInvoiceInclude<ExtArgs> | null
    where?: IntakeInvoiceWhereInput
  }

  /**
   * IntakeAuditLog without action
   */
  export type IntakeAuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeAuditLog
     */
    select?: IntakeAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeAuditLog
     */
    omit?: IntakeAuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IntakeAuditLogInclude<ExtArgs> | null
  }


  /**
   * Model IntakeSetting
   */

  export type AggregateIntakeSetting = {
    _count: IntakeSettingCountAggregateOutputType | null
    _avg: IntakeSettingAvgAggregateOutputType | null
    _sum: IntakeSettingSumAggregateOutputType | null
    _min: IntakeSettingMinAggregateOutputType | null
    _max: IntakeSettingMaxAggregateOutputType | null
  }

  export type IntakeSettingAvgAggregateOutputType = {
    id: number | null
    gstRate: number | null
    confidenceThreshold: number | null
    retentionDays: number | null
  }

  export type IntakeSettingSumAggregateOutputType = {
    id: number | null
    gstRate: number | null
    confidenceThreshold: number | null
    retentionDays: number | null
  }

  export type IntakeSettingMinAggregateOutputType = {
    id: number | null
    defaultAccountCode: string | null
    defaultTaxType: string | null
    gstRate: number | null
    confidenceThreshold: number | null
    csvPreset: string | null
    csvDateFormat: string | null
    csvColumnMap: string | null
    retentionDays: number | null
  }

  export type IntakeSettingMaxAggregateOutputType = {
    id: number | null
    defaultAccountCode: string | null
    defaultTaxType: string | null
    gstRate: number | null
    confidenceThreshold: number | null
    csvPreset: string | null
    csvDateFormat: string | null
    csvColumnMap: string | null
    retentionDays: number | null
  }

  export type IntakeSettingCountAggregateOutputType = {
    id: number
    defaultAccountCode: number
    defaultTaxType: number
    gstRate: number
    confidenceThreshold: number
    csvPreset: number
    csvDateFormat: number
    csvColumnMap: number
    retentionDays: number
    _all: number
  }


  export type IntakeSettingAvgAggregateInputType = {
    id?: true
    gstRate?: true
    confidenceThreshold?: true
    retentionDays?: true
  }

  export type IntakeSettingSumAggregateInputType = {
    id?: true
    gstRate?: true
    confidenceThreshold?: true
    retentionDays?: true
  }

  export type IntakeSettingMinAggregateInputType = {
    id?: true
    defaultAccountCode?: true
    defaultTaxType?: true
    gstRate?: true
    confidenceThreshold?: true
    csvPreset?: true
    csvDateFormat?: true
    csvColumnMap?: true
    retentionDays?: true
  }

  export type IntakeSettingMaxAggregateInputType = {
    id?: true
    defaultAccountCode?: true
    defaultTaxType?: true
    gstRate?: true
    confidenceThreshold?: true
    csvPreset?: true
    csvDateFormat?: true
    csvColumnMap?: true
    retentionDays?: true
  }

  export type IntakeSettingCountAggregateInputType = {
    id?: true
    defaultAccountCode?: true
    defaultTaxType?: true
    gstRate?: true
    confidenceThreshold?: true
    csvPreset?: true
    csvDateFormat?: true
    csvColumnMap?: true
    retentionDays?: true
    _all?: true
  }

  export type IntakeSettingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeSetting to aggregate.
     */
    where?: IntakeSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeSettings to fetch.
     */
    orderBy?: IntakeSettingOrderByWithRelationInput | IntakeSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IntakeSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned IntakeSettings
    **/
    _count?: true | IntakeSettingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: IntakeSettingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: IntakeSettingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IntakeSettingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IntakeSettingMaxAggregateInputType
  }

  export type GetIntakeSettingAggregateType<T extends IntakeSettingAggregateArgs> = {
        [P in keyof T & keyof AggregateIntakeSetting]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIntakeSetting[P]>
      : GetScalarType<T[P], AggregateIntakeSetting[P]>
  }




  export type IntakeSettingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IntakeSettingWhereInput
    orderBy?: IntakeSettingOrderByWithAggregationInput | IntakeSettingOrderByWithAggregationInput[]
    by: IntakeSettingScalarFieldEnum[] | IntakeSettingScalarFieldEnum
    having?: IntakeSettingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IntakeSettingCountAggregateInputType | true
    _avg?: IntakeSettingAvgAggregateInputType
    _sum?: IntakeSettingSumAggregateInputType
    _min?: IntakeSettingMinAggregateInputType
    _max?: IntakeSettingMaxAggregateInputType
  }

  export type IntakeSettingGroupByOutputType = {
    id: number
    defaultAccountCode: string
    defaultTaxType: string
    gstRate: number
    confidenceThreshold: number
    csvPreset: string
    csvDateFormat: string
    csvColumnMap: string
    retentionDays: number
    _count: IntakeSettingCountAggregateOutputType | null
    _avg: IntakeSettingAvgAggregateOutputType | null
    _sum: IntakeSettingSumAggregateOutputType | null
    _min: IntakeSettingMinAggregateOutputType | null
    _max: IntakeSettingMaxAggregateOutputType | null
  }

  type GetIntakeSettingGroupByPayload<T extends IntakeSettingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IntakeSettingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IntakeSettingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IntakeSettingGroupByOutputType[P]>
            : GetScalarType<T[P], IntakeSettingGroupByOutputType[P]>
        }
      >
    >


  export type IntakeSettingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    defaultAccountCode?: boolean
    defaultTaxType?: boolean
    gstRate?: boolean
    confidenceThreshold?: boolean
    csvPreset?: boolean
    csvDateFormat?: boolean
    csvColumnMap?: boolean
    retentionDays?: boolean
  }, ExtArgs["result"]["intakeSetting"]>

  export type IntakeSettingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    defaultAccountCode?: boolean
    defaultTaxType?: boolean
    gstRate?: boolean
    confidenceThreshold?: boolean
    csvPreset?: boolean
    csvDateFormat?: boolean
    csvColumnMap?: boolean
    retentionDays?: boolean
  }, ExtArgs["result"]["intakeSetting"]>

  export type IntakeSettingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    defaultAccountCode?: boolean
    defaultTaxType?: boolean
    gstRate?: boolean
    confidenceThreshold?: boolean
    csvPreset?: boolean
    csvDateFormat?: boolean
    csvColumnMap?: boolean
    retentionDays?: boolean
  }, ExtArgs["result"]["intakeSetting"]>

  export type IntakeSettingSelectScalar = {
    id?: boolean
    defaultAccountCode?: boolean
    defaultTaxType?: boolean
    gstRate?: boolean
    confidenceThreshold?: boolean
    csvPreset?: boolean
    csvDateFormat?: boolean
    csvColumnMap?: boolean
    retentionDays?: boolean
  }

  export type IntakeSettingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "defaultAccountCode" | "defaultTaxType" | "gstRate" | "confidenceThreshold" | "csvPreset" | "csvDateFormat" | "csvColumnMap" | "retentionDays", ExtArgs["result"]["intakeSetting"]>

  export type $IntakeSettingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "IntakeSetting"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      defaultAccountCode: string
      defaultTaxType: string
      gstRate: number
      confidenceThreshold: number
      csvPreset: string
      csvDateFormat: string
      csvColumnMap: string
      retentionDays: number
    }, ExtArgs["result"]["intakeSetting"]>
    composites: {}
  }

  type IntakeSettingGetPayload<S extends boolean | null | undefined | IntakeSettingDefaultArgs> = $Result.GetResult<Prisma.$IntakeSettingPayload, S>

  type IntakeSettingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IntakeSettingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IntakeSettingCountAggregateInputType | true
    }

  export interface IntakeSettingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['IntakeSetting'], meta: { name: 'IntakeSetting' } }
    /**
     * Find zero or one IntakeSetting that matches the filter.
     * @param {IntakeSettingFindUniqueArgs} args - Arguments to find a IntakeSetting
     * @example
     * // Get one IntakeSetting
     * const intakeSetting = await prisma.intakeSetting.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IntakeSettingFindUniqueArgs>(args: SelectSubset<T, IntakeSettingFindUniqueArgs<ExtArgs>>): Prisma__IntakeSettingClient<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one IntakeSetting that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IntakeSettingFindUniqueOrThrowArgs} args - Arguments to find a IntakeSetting
     * @example
     * // Get one IntakeSetting
     * const intakeSetting = await prisma.intakeSetting.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IntakeSettingFindUniqueOrThrowArgs>(args: SelectSubset<T, IntakeSettingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IntakeSettingClient<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeSetting that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeSettingFindFirstArgs} args - Arguments to find a IntakeSetting
     * @example
     * // Get one IntakeSetting
     * const intakeSetting = await prisma.intakeSetting.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IntakeSettingFindFirstArgs>(args?: SelectSubset<T, IntakeSettingFindFirstArgs<ExtArgs>>): Prisma__IntakeSettingClient<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IntakeSetting that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeSettingFindFirstOrThrowArgs} args - Arguments to find a IntakeSetting
     * @example
     * // Get one IntakeSetting
     * const intakeSetting = await prisma.intakeSetting.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IntakeSettingFindFirstOrThrowArgs>(args?: SelectSubset<T, IntakeSettingFindFirstOrThrowArgs<ExtArgs>>): Prisma__IntakeSettingClient<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more IntakeSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeSettingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all IntakeSettings
     * const intakeSettings = await prisma.intakeSetting.findMany()
     * 
     * // Get first 10 IntakeSettings
     * const intakeSettings = await prisma.intakeSetting.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const intakeSettingWithIdOnly = await prisma.intakeSetting.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IntakeSettingFindManyArgs>(args?: SelectSubset<T, IntakeSettingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a IntakeSetting.
     * @param {IntakeSettingCreateArgs} args - Arguments to create a IntakeSetting.
     * @example
     * // Create one IntakeSetting
     * const IntakeSetting = await prisma.intakeSetting.create({
     *   data: {
     *     // ... data to create a IntakeSetting
     *   }
     * })
     * 
     */
    create<T extends IntakeSettingCreateArgs>(args: SelectSubset<T, IntakeSettingCreateArgs<ExtArgs>>): Prisma__IntakeSettingClient<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many IntakeSettings.
     * @param {IntakeSettingCreateManyArgs} args - Arguments to create many IntakeSettings.
     * @example
     * // Create many IntakeSettings
     * const intakeSetting = await prisma.intakeSetting.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IntakeSettingCreateManyArgs>(args?: SelectSubset<T, IntakeSettingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many IntakeSettings and returns the data saved in the database.
     * @param {IntakeSettingCreateManyAndReturnArgs} args - Arguments to create many IntakeSettings.
     * @example
     * // Create many IntakeSettings
     * const intakeSetting = await prisma.intakeSetting.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many IntakeSettings and only return the `id`
     * const intakeSettingWithIdOnly = await prisma.intakeSetting.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IntakeSettingCreateManyAndReturnArgs>(args?: SelectSubset<T, IntakeSettingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a IntakeSetting.
     * @param {IntakeSettingDeleteArgs} args - Arguments to delete one IntakeSetting.
     * @example
     * // Delete one IntakeSetting
     * const IntakeSetting = await prisma.intakeSetting.delete({
     *   where: {
     *     // ... filter to delete one IntakeSetting
     *   }
     * })
     * 
     */
    delete<T extends IntakeSettingDeleteArgs>(args: SelectSubset<T, IntakeSettingDeleteArgs<ExtArgs>>): Prisma__IntakeSettingClient<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one IntakeSetting.
     * @param {IntakeSettingUpdateArgs} args - Arguments to update one IntakeSetting.
     * @example
     * // Update one IntakeSetting
     * const intakeSetting = await prisma.intakeSetting.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IntakeSettingUpdateArgs>(args: SelectSubset<T, IntakeSettingUpdateArgs<ExtArgs>>): Prisma__IntakeSettingClient<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more IntakeSettings.
     * @param {IntakeSettingDeleteManyArgs} args - Arguments to filter IntakeSettings to delete.
     * @example
     * // Delete a few IntakeSettings
     * const { count } = await prisma.intakeSetting.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IntakeSettingDeleteManyArgs>(args?: SelectSubset<T, IntakeSettingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeSettingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many IntakeSettings
     * const intakeSetting = await prisma.intakeSetting.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IntakeSettingUpdateManyArgs>(args: SelectSubset<T, IntakeSettingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IntakeSettings and returns the data updated in the database.
     * @param {IntakeSettingUpdateManyAndReturnArgs} args - Arguments to update many IntakeSettings.
     * @example
     * // Update many IntakeSettings
     * const intakeSetting = await prisma.intakeSetting.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more IntakeSettings and only return the `id`
     * const intakeSettingWithIdOnly = await prisma.intakeSetting.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends IntakeSettingUpdateManyAndReturnArgs>(args: SelectSubset<T, IntakeSettingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one IntakeSetting.
     * @param {IntakeSettingUpsertArgs} args - Arguments to update or create a IntakeSetting.
     * @example
     * // Update or create a IntakeSetting
     * const intakeSetting = await prisma.intakeSetting.upsert({
     *   create: {
     *     // ... data to create a IntakeSetting
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the IntakeSetting we want to update
     *   }
     * })
     */
    upsert<T extends IntakeSettingUpsertArgs>(args: SelectSubset<T, IntakeSettingUpsertArgs<ExtArgs>>): Prisma__IntakeSettingClient<$Result.GetResult<Prisma.$IntakeSettingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of IntakeSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeSettingCountArgs} args - Arguments to filter IntakeSettings to count.
     * @example
     * // Count the number of IntakeSettings
     * const count = await prisma.intakeSetting.count({
     *   where: {
     *     // ... the filter for the IntakeSettings we want to count
     *   }
     * })
    **/
    count<T extends IntakeSettingCountArgs>(
      args?: Subset<T, IntakeSettingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IntakeSettingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a IntakeSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeSettingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IntakeSettingAggregateArgs>(args: Subset<T, IntakeSettingAggregateArgs>): Prisma.PrismaPromise<GetIntakeSettingAggregateType<T>>

    /**
     * Group by IntakeSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IntakeSettingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IntakeSettingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IntakeSettingGroupByArgs['orderBy'] }
        : { orderBy?: IntakeSettingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IntakeSettingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIntakeSettingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the IntakeSetting model
   */
  readonly fields: IntakeSettingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for IntakeSetting.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IntakeSettingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the IntakeSetting model
   */
  interface IntakeSettingFieldRefs {
    readonly id: FieldRef<"IntakeSetting", 'Int'>
    readonly defaultAccountCode: FieldRef<"IntakeSetting", 'String'>
    readonly defaultTaxType: FieldRef<"IntakeSetting", 'String'>
    readonly gstRate: FieldRef<"IntakeSetting", 'Float'>
    readonly confidenceThreshold: FieldRef<"IntakeSetting", 'Float'>
    readonly csvPreset: FieldRef<"IntakeSetting", 'String'>
    readonly csvDateFormat: FieldRef<"IntakeSetting", 'String'>
    readonly csvColumnMap: FieldRef<"IntakeSetting", 'String'>
    readonly retentionDays: FieldRef<"IntakeSetting", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * IntakeSetting findUnique
   */
  export type IntakeSettingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * Filter, which IntakeSetting to fetch.
     */
    where: IntakeSettingWhereUniqueInput
  }

  /**
   * IntakeSetting findUniqueOrThrow
   */
  export type IntakeSettingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * Filter, which IntakeSetting to fetch.
     */
    where: IntakeSettingWhereUniqueInput
  }

  /**
   * IntakeSetting findFirst
   */
  export type IntakeSettingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * Filter, which IntakeSetting to fetch.
     */
    where?: IntakeSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeSettings to fetch.
     */
    orderBy?: IntakeSettingOrderByWithRelationInput | IntakeSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeSettings.
     */
    cursor?: IntakeSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeSettings.
     */
    distinct?: IntakeSettingScalarFieldEnum | IntakeSettingScalarFieldEnum[]
  }

  /**
   * IntakeSetting findFirstOrThrow
   */
  export type IntakeSettingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * Filter, which IntakeSetting to fetch.
     */
    where?: IntakeSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeSettings to fetch.
     */
    orderBy?: IntakeSettingOrderByWithRelationInput | IntakeSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IntakeSettings.
     */
    cursor?: IntakeSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IntakeSettings.
     */
    distinct?: IntakeSettingScalarFieldEnum | IntakeSettingScalarFieldEnum[]
  }

  /**
   * IntakeSetting findMany
   */
  export type IntakeSettingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * Filter, which IntakeSettings to fetch.
     */
    where?: IntakeSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IntakeSettings to fetch.
     */
    orderBy?: IntakeSettingOrderByWithRelationInput | IntakeSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing IntakeSettings.
     */
    cursor?: IntakeSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IntakeSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IntakeSettings.
     */
    skip?: number
    distinct?: IntakeSettingScalarFieldEnum | IntakeSettingScalarFieldEnum[]
  }

  /**
   * IntakeSetting create
   */
  export type IntakeSettingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * The data needed to create a IntakeSetting.
     */
    data?: XOR<IntakeSettingCreateInput, IntakeSettingUncheckedCreateInput>
  }

  /**
   * IntakeSetting createMany
   */
  export type IntakeSettingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many IntakeSettings.
     */
    data: IntakeSettingCreateManyInput | IntakeSettingCreateManyInput[]
  }

  /**
   * IntakeSetting createManyAndReturn
   */
  export type IntakeSettingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * The data used to create many IntakeSettings.
     */
    data: IntakeSettingCreateManyInput | IntakeSettingCreateManyInput[]
  }

  /**
   * IntakeSetting update
   */
  export type IntakeSettingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * The data needed to update a IntakeSetting.
     */
    data: XOR<IntakeSettingUpdateInput, IntakeSettingUncheckedUpdateInput>
    /**
     * Choose, which IntakeSetting to update.
     */
    where: IntakeSettingWhereUniqueInput
  }

  /**
   * IntakeSetting updateMany
   */
  export type IntakeSettingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update IntakeSettings.
     */
    data: XOR<IntakeSettingUpdateManyMutationInput, IntakeSettingUncheckedUpdateManyInput>
    /**
     * Filter which IntakeSettings to update
     */
    where?: IntakeSettingWhereInput
    /**
     * Limit how many IntakeSettings to update.
     */
    limit?: number
  }

  /**
   * IntakeSetting updateManyAndReturn
   */
  export type IntakeSettingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * The data used to update IntakeSettings.
     */
    data: XOR<IntakeSettingUpdateManyMutationInput, IntakeSettingUncheckedUpdateManyInput>
    /**
     * Filter which IntakeSettings to update
     */
    where?: IntakeSettingWhereInput
    /**
     * Limit how many IntakeSettings to update.
     */
    limit?: number
  }

  /**
   * IntakeSetting upsert
   */
  export type IntakeSettingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * The filter to search for the IntakeSetting to update in case it exists.
     */
    where: IntakeSettingWhereUniqueInput
    /**
     * In case the IntakeSetting found by the `where` argument doesn't exist, create a new IntakeSetting with this data.
     */
    create: XOR<IntakeSettingCreateInput, IntakeSettingUncheckedCreateInput>
    /**
     * In case the IntakeSetting was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IntakeSettingUpdateInput, IntakeSettingUncheckedUpdateInput>
  }

  /**
   * IntakeSetting delete
   */
  export type IntakeSettingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
    /**
     * Filter which IntakeSetting to delete.
     */
    where: IntakeSettingWhereUniqueInput
  }

  /**
   * IntakeSetting deleteMany
   */
  export type IntakeSettingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IntakeSettings to delete
     */
    where?: IntakeSettingWhereInput
    /**
     * Limit how many IntakeSettings to delete.
     */
    limit?: number
  }

  /**
   * IntakeSetting without action
   */
  export type IntakeSettingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IntakeSetting
     */
    select?: IntakeSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IntakeSetting
     */
    omit?: IntakeSettingOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const IntakeFileScalarFieldEnum: {
    id: 'id',
    storagePath: 'storagePath',
    sha256: 'sha256',
    mimeType: 'mimeType',
    sizeBytes: 'sizeBytes',
    originalName: 'originalName',
    isSample: 'isSample',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt'
  };

  export type IntakeFileScalarFieldEnum = (typeof IntakeFileScalarFieldEnum)[keyof typeof IntakeFileScalarFieldEnum]


  export const IntakeInvoiceScalarFieldEnum: {
    id: 'id',
    status: 'status',
    supplierName: 'supplierName',
    supplierAbn: 'supplierAbn',
    invoiceNumber: 'invoiceNumber',
    invoiceDate: 'invoiceDate',
    dueDate: 'dueDate',
    currency: 'currency',
    lineItems: 'lineItems',
    subtotal: 'subtotal',
    gstAmount: 'gstAmount',
    total: 'total',
    notes: 'notes',
    fieldConfidence: 'fieldConfidence',
    flags: 'flags',
    sessionId: 'sessionId',
    fileId: 'fileId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type IntakeInvoiceScalarFieldEnum = (typeof IntakeInvoiceScalarFieldEnum)[keyof typeof IntakeInvoiceScalarFieldEnum]


  export const IntakeExportBatchScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    rowCount: 'rowCount'
  };

  export type IntakeExportBatchScalarFieldEnum = (typeof IntakeExportBatchScalarFieldEnum)[keyof typeof IntakeExportBatchScalarFieldEnum]


  export const IntakeInvoiceExportScalarFieldEnum: {
    id: 'id',
    invoiceId: 'invoiceId',
    batchId: 'batchId',
    createdAt: 'createdAt'
  };

  export type IntakeInvoiceExportScalarFieldEnum = (typeof IntakeInvoiceExportScalarFieldEnum)[keyof typeof IntakeInvoiceExportScalarFieldEnum]


  export const IntakeAuditLogScalarFieldEnum: {
    id: 'id',
    invoiceId: 'invoiceId',
    actor: 'actor',
    action: 'action',
    field: 'field',
    oldValue: 'oldValue',
    newValue: 'newValue',
    createdAt: 'createdAt'
  };

  export type IntakeAuditLogScalarFieldEnum = (typeof IntakeAuditLogScalarFieldEnum)[keyof typeof IntakeAuditLogScalarFieldEnum]


  export const IntakeSettingScalarFieldEnum: {
    id: 'id',
    defaultAccountCode: 'defaultAccountCode',
    defaultTaxType: 'defaultTaxType',
    gstRate: 'gstRate',
    confidenceThreshold: 'confidenceThreshold',
    csvPreset: 'csvPreset',
    csvDateFormat: 'csvDateFormat',
    csvColumnMap: 'csvColumnMap',
    retentionDays: 'retentionDays'
  };

  export type IntakeSettingScalarFieldEnum = (typeof IntakeSettingScalarFieldEnum)[keyof typeof IntakeSettingScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type IntakeFileWhereInput = {
    AND?: IntakeFileWhereInput | IntakeFileWhereInput[]
    OR?: IntakeFileWhereInput[]
    NOT?: IntakeFileWhereInput | IntakeFileWhereInput[]
    id?: StringFilter<"IntakeFile"> | string
    storagePath?: StringFilter<"IntakeFile"> | string
    sha256?: StringFilter<"IntakeFile"> | string
    mimeType?: StringFilter<"IntakeFile"> | string
    sizeBytes?: IntFilter<"IntakeFile"> | number
    originalName?: StringFilter<"IntakeFile"> | string
    isSample?: BoolFilter<"IntakeFile"> | boolean
    deletedAt?: DateTimeNullableFilter<"IntakeFile"> | Date | string | null
    createdAt?: DateTimeFilter<"IntakeFile"> | Date | string
    invoices?: IntakeInvoiceListRelationFilter
  }

  export type IntakeFileOrderByWithRelationInput = {
    id?: SortOrder
    storagePath?: SortOrder
    sha256?: SortOrder
    mimeType?: SortOrder
    sizeBytes?: SortOrder
    originalName?: SortOrder
    isSample?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    invoices?: IntakeInvoiceOrderByRelationAggregateInput
  }

  export type IntakeFileWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sha256?: string
    AND?: IntakeFileWhereInput | IntakeFileWhereInput[]
    OR?: IntakeFileWhereInput[]
    NOT?: IntakeFileWhereInput | IntakeFileWhereInput[]
    storagePath?: StringFilter<"IntakeFile"> | string
    mimeType?: StringFilter<"IntakeFile"> | string
    sizeBytes?: IntFilter<"IntakeFile"> | number
    originalName?: StringFilter<"IntakeFile"> | string
    isSample?: BoolFilter<"IntakeFile"> | boolean
    deletedAt?: DateTimeNullableFilter<"IntakeFile"> | Date | string | null
    createdAt?: DateTimeFilter<"IntakeFile"> | Date | string
    invoices?: IntakeInvoiceListRelationFilter
  }, "id" | "sha256">

  export type IntakeFileOrderByWithAggregationInput = {
    id?: SortOrder
    storagePath?: SortOrder
    sha256?: SortOrder
    mimeType?: SortOrder
    sizeBytes?: SortOrder
    originalName?: SortOrder
    isSample?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: IntakeFileCountOrderByAggregateInput
    _avg?: IntakeFileAvgOrderByAggregateInput
    _max?: IntakeFileMaxOrderByAggregateInput
    _min?: IntakeFileMinOrderByAggregateInput
    _sum?: IntakeFileSumOrderByAggregateInput
  }

  export type IntakeFileScalarWhereWithAggregatesInput = {
    AND?: IntakeFileScalarWhereWithAggregatesInput | IntakeFileScalarWhereWithAggregatesInput[]
    OR?: IntakeFileScalarWhereWithAggregatesInput[]
    NOT?: IntakeFileScalarWhereWithAggregatesInput | IntakeFileScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"IntakeFile"> | string
    storagePath?: StringWithAggregatesFilter<"IntakeFile"> | string
    sha256?: StringWithAggregatesFilter<"IntakeFile"> | string
    mimeType?: StringWithAggregatesFilter<"IntakeFile"> | string
    sizeBytes?: IntWithAggregatesFilter<"IntakeFile"> | number
    originalName?: StringWithAggregatesFilter<"IntakeFile"> | string
    isSample?: BoolWithAggregatesFilter<"IntakeFile"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"IntakeFile"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"IntakeFile"> | Date | string
  }

  export type IntakeInvoiceWhereInput = {
    AND?: IntakeInvoiceWhereInput | IntakeInvoiceWhereInput[]
    OR?: IntakeInvoiceWhereInput[]
    NOT?: IntakeInvoiceWhereInput | IntakeInvoiceWhereInput[]
    id?: StringFilter<"IntakeInvoice"> | string
    status?: StringFilter<"IntakeInvoice"> | string
    supplierName?: StringNullableFilter<"IntakeInvoice"> | string | null
    supplierAbn?: StringNullableFilter<"IntakeInvoice"> | string | null
    invoiceNumber?: StringNullableFilter<"IntakeInvoice"> | string | null
    invoiceDate?: DateTimeNullableFilter<"IntakeInvoice"> | Date | string | null
    dueDate?: DateTimeNullableFilter<"IntakeInvoice"> | Date | string | null
    currency?: StringNullableFilter<"IntakeInvoice"> | string | null
    lineItems?: StringFilter<"IntakeInvoice"> | string
    subtotal?: FloatNullableFilter<"IntakeInvoice"> | number | null
    gstAmount?: FloatNullableFilter<"IntakeInvoice"> | number | null
    total?: FloatNullableFilter<"IntakeInvoice"> | number | null
    notes?: StringNullableFilter<"IntakeInvoice"> | string | null
    fieldConfidence?: StringFilter<"IntakeInvoice"> | string
    flags?: StringFilter<"IntakeInvoice"> | string
    sessionId?: StringNullableFilter<"IntakeInvoice"> | string | null
    fileId?: StringFilter<"IntakeInvoice"> | string
    createdAt?: DateTimeFilter<"IntakeInvoice"> | Date | string
    updatedAt?: DateTimeFilter<"IntakeInvoice"> | Date | string
    file?: XOR<IntakeFileScalarRelationFilter, IntakeFileWhereInput>
    exports?: IntakeInvoiceExportListRelationFilter
    auditLogs?: IntakeAuditLogListRelationFilter
  }

  export type IntakeInvoiceOrderByWithRelationInput = {
    id?: SortOrder
    status?: SortOrder
    supplierName?: SortOrderInput | SortOrder
    supplierAbn?: SortOrderInput | SortOrder
    invoiceNumber?: SortOrderInput | SortOrder
    invoiceDate?: SortOrderInput | SortOrder
    dueDate?: SortOrderInput | SortOrder
    currency?: SortOrderInput | SortOrder
    lineItems?: SortOrder
    subtotal?: SortOrderInput | SortOrder
    gstAmount?: SortOrderInput | SortOrder
    total?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    fieldConfidence?: SortOrder
    flags?: SortOrder
    sessionId?: SortOrderInput | SortOrder
    fileId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    file?: IntakeFileOrderByWithRelationInput
    exports?: IntakeInvoiceExportOrderByRelationAggregateInput
    auditLogs?: IntakeAuditLogOrderByRelationAggregateInput
  }

  export type IntakeInvoiceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: IntakeInvoiceWhereInput | IntakeInvoiceWhereInput[]
    OR?: IntakeInvoiceWhereInput[]
    NOT?: IntakeInvoiceWhereInput | IntakeInvoiceWhereInput[]
    status?: StringFilter<"IntakeInvoice"> | string
    supplierName?: StringNullableFilter<"IntakeInvoice"> | string | null
    supplierAbn?: StringNullableFilter<"IntakeInvoice"> | string | null
    invoiceNumber?: StringNullableFilter<"IntakeInvoice"> | string | null
    invoiceDate?: DateTimeNullableFilter<"IntakeInvoice"> | Date | string | null
    dueDate?: DateTimeNullableFilter<"IntakeInvoice"> | Date | string | null
    currency?: StringNullableFilter<"IntakeInvoice"> | string | null
    lineItems?: StringFilter<"IntakeInvoice"> | string
    subtotal?: FloatNullableFilter<"IntakeInvoice"> | number | null
    gstAmount?: FloatNullableFilter<"IntakeInvoice"> | number | null
    total?: FloatNullableFilter<"IntakeInvoice"> | number | null
    notes?: StringNullableFilter<"IntakeInvoice"> | string | null
    fieldConfidence?: StringFilter<"IntakeInvoice"> | string
    flags?: StringFilter<"IntakeInvoice"> | string
    sessionId?: StringNullableFilter<"IntakeInvoice"> | string | null
    fileId?: StringFilter<"IntakeInvoice"> | string
    createdAt?: DateTimeFilter<"IntakeInvoice"> | Date | string
    updatedAt?: DateTimeFilter<"IntakeInvoice"> | Date | string
    file?: XOR<IntakeFileScalarRelationFilter, IntakeFileWhereInput>
    exports?: IntakeInvoiceExportListRelationFilter
    auditLogs?: IntakeAuditLogListRelationFilter
  }, "id">

  export type IntakeInvoiceOrderByWithAggregationInput = {
    id?: SortOrder
    status?: SortOrder
    supplierName?: SortOrderInput | SortOrder
    supplierAbn?: SortOrderInput | SortOrder
    invoiceNumber?: SortOrderInput | SortOrder
    invoiceDate?: SortOrderInput | SortOrder
    dueDate?: SortOrderInput | SortOrder
    currency?: SortOrderInput | SortOrder
    lineItems?: SortOrder
    subtotal?: SortOrderInput | SortOrder
    gstAmount?: SortOrderInput | SortOrder
    total?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    fieldConfidence?: SortOrder
    flags?: SortOrder
    sessionId?: SortOrderInput | SortOrder
    fileId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: IntakeInvoiceCountOrderByAggregateInput
    _avg?: IntakeInvoiceAvgOrderByAggregateInput
    _max?: IntakeInvoiceMaxOrderByAggregateInput
    _min?: IntakeInvoiceMinOrderByAggregateInput
    _sum?: IntakeInvoiceSumOrderByAggregateInput
  }

  export type IntakeInvoiceScalarWhereWithAggregatesInput = {
    AND?: IntakeInvoiceScalarWhereWithAggregatesInput | IntakeInvoiceScalarWhereWithAggregatesInput[]
    OR?: IntakeInvoiceScalarWhereWithAggregatesInput[]
    NOT?: IntakeInvoiceScalarWhereWithAggregatesInput | IntakeInvoiceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"IntakeInvoice"> | string
    status?: StringWithAggregatesFilter<"IntakeInvoice"> | string
    supplierName?: StringNullableWithAggregatesFilter<"IntakeInvoice"> | string | null
    supplierAbn?: StringNullableWithAggregatesFilter<"IntakeInvoice"> | string | null
    invoiceNumber?: StringNullableWithAggregatesFilter<"IntakeInvoice"> | string | null
    invoiceDate?: DateTimeNullableWithAggregatesFilter<"IntakeInvoice"> | Date | string | null
    dueDate?: DateTimeNullableWithAggregatesFilter<"IntakeInvoice"> | Date | string | null
    currency?: StringNullableWithAggregatesFilter<"IntakeInvoice"> | string | null
    lineItems?: StringWithAggregatesFilter<"IntakeInvoice"> | string
    subtotal?: FloatNullableWithAggregatesFilter<"IntakeInvoice"> | number | null
    gstAmount?: FloatNullableWithAggregatesFilter<"IntakeInvoice"> | number | null
    total?: FloatNullableWithAggregatesFilter<"IntakeInvoice"> | number | null
    notes?: StringNullableWithAggregatesFilter<"IntakeInvoice"> | string | null
    fieldConfidence?: StringWithAggregatesFilter<"IntakeInvoice"> | string
    flags?: StringWithAggregatesFilter<"IntakeInvoice"> | string
    sessionId?: StringNullableWithAggregatesFilter<"IntakeInvoice"> | string | null
    fileId?: StringWithAggregatesFilter<"IntakeInvoice"> | string
    createdAt?: DateTimeWithAggregatesFilter<"IntakeInvoice"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"IntakeInvoice"> | Date | string
  }

  export type IntakeExportBatchWhereInput = {
    AND?: IntakeExportBatchWhereInput | IntakeExportBatchWhereInput[]
    OR?: IntakeExportBatchWhereInput[]
    NOT?: IntakeExportBatchWhereInput | IntakeExportBatchWhereInput[]
    id?: StringFilter<"IntakeExportBatch"> | string
    createdAt?: DateTimeFilter<"IntakeExportBatch"> | Date | string
    rowCount?: IntFilter<"IntakeExportBatch"> | number
    exports?: IntakeInvoiceExportListRelationFilter
  }

  export type IntakeExportBatchOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    rowCount?: SortOrder
    exports?: IntakeInvoiceExportOrderByRelationAggregateInput
  }

  export type IntakeExportBatchWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: IntakeExportBatchWhereInput | IntakeExportBatchWhereInput[]
    OR?: IntakeExportBatchWhereInput[]
    NOT?: IntakeExportBatchWhereInput | IntakeExportBatchWhereInput[]
    createdAt?: DateTimeFilter<"IntakeExportBatch"> | Date | string
    rowCount?: IntFilter<"IntakeExportBatch"> | number
    exports?: IntakeInvoiceExportListRelationFilter
  }, "id">

  export type IntakeExportBatchOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    rowCount?: SortOrder
    _count?: IntakeExportBatchCountOrderByAggregateInput
    _avg?: IntakeExportBatchAvgOrderByAggregateInput
    _max?: IntakeExportBatchMaxOrderByAggregateInput
    _min?: IntakeExportBatchMinOrderByAggregateInput
    _sum?: IntakeExportBatchSumOrderByAggregateInput
  }

  export type IntakeExportBatchScalarWhereWithAggregatesInput = {
    AND?: IntakeExportBatchScalarWhereWithAggregatesInput | IntakeExportBatchScalarWhereWithAggregatesInput[]
    OR?: IntakeExportBatchScalarWhereWithAggregatesInput[]
    NOT?: IntakeExportBatchScalarWhereWithAggregatesInput | IntakeExportBatchScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"IntakeExportBatch"> | string
    createdAt?: DateTimeWithAggregatesFilter<"IntakeExportBatch"> | Date | string
    rowCount?: IntWithAggregatesFilter<"IntakeExportBatch"> | number
  }

  export type IntakeInvoiceExportWhereInput = {
    AND?: IntakeInvoiceExportWhereInput | IntakeInvoiceExportWhereInput[]
    OR?: IntakeInvoiceExportWhereInput[]
    NOT?: IntakeInvoiceExportWhereInput | IntakeInvoiceExportWhereInput[]
    id?: StringFilter<"IntakeInvoiceExport"> | string
    invoiceId?: StringFilter<"IntakeInvoiceExport"> | string
    batchId?: StringFilter<"IntakeInvoiceExport"> | string
    createdAt?: DateTimeFilter<"IntakeInvoiceExport"> | Date | string
    invoice?: XOR<IntakeInvoiceScalarRelationFilter, IntakeInvoiceWhereInput>
    batch?: XOR<IntakeExportBatchScalarRelationFilter, IntakeExportBatchWhereInput>
  }

  export type IntakeInvoiceExportOrderByWithRelationInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
    invoice?: IntakeInvoiceOrderByWithRelationInput
    batch?: IntakeExportBatchOrderByWithRelationInput
  }

  export type IntakeInvoiceExportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: IntakeInvoiceExportWhereInput | IntakeInvoiceExportWhereInput[]
    OR?: IntakeInvoiceExportWhereInput[]
    NOT?: IntakeInvoiceExportWhereInput | IntakeInvoiceExportWhereInput[]
    invoiceId?: StringFilter<"IntakeInvoiceExport"> | string
    batchId?: StringFilter<"IntakeInvoiceExport"> | string
    createdAt?: DateTimeFilter<"IntakeInvoiceExport"> | Date | string
    invoice?: XOR<IntakeInvoiceScalarRelationFilter, IntakeInvoiceWhereInput>
    batch?: XOR<IntakeExportBatchScalarRelationFilter, IntakeExportBatchWhereInput>
  }, "id">

  export type IntakeInvoiceExportOrderByWithAggregationInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
    _count?: IntakeInvoiceExportCountOrderByAggregateInput
    _max?: IntakeInvoiceExportMaxOrderByAggregateInput
    _min?: IntakeInvoiceExportMinOrderByAggregateInput
  }

  export type IntakeInvoiceExportScalarWhereWithAggregatesInput = {
    AND?: IntakeInvoiceExportScalarWhereWithAggregatesInput | IntakeInvoiceExportScalarWhereWithAggregatesInput[]
    OR?: IntakeInvoiceExportScalarWhereWithAggregatesInput[]
    NOT?: IntakeInvoiceExportScalarWhereWithAggregatesInput | IntakeInvoiceExportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"IntakeInvoiceExport"> | string
    invoiceId?: StringWithAggregatesFilter<"IntakeInvoiceExport"> | string
    batchId?: StringWithAggregatesFilter<"IntakeInvoiceExport"> | string
    createdAt?: DateTimeWithAggregatesFilter<"IntakeInvoiceExport"> | Date | string
  }

  export type IntakeAuditLogWhereInput = {
    AND?: IntakeAuditLogWhereInput | IntakeAuditLogWhereInput[]
    OR?: IntakeAuditLogWhereInput[]
    NOT?: IntakeAuditLogWhereInput | IntakeAuditLogWhereInput[]
    id?: StringFilter<"IntakeAuditLog"> | string
    invoiceId?: StringNullableFilter<"IntakeAuditLog"> | string | null
    actor?: StringFilter<"IntakeAuditLog"> | string
    action?: StringFilter<"IntakeAuditLog"> | string
    field?: StringNullableFilter<"IntakeAuditLog"> | string | null
    oldValue?: StringNullableFilter<"IntakeAuditLog"> | string | null
    newValue?: StringNullableFilter<"IntakeAuditLog"> | string | null
    createdAt?: DateTimeFilter<"IntakeAuditLog"> | Date | string
    invoice?: XOR<IntakeInvoiceNullableScalarRelationFilter, IntakeInvoiceWhereInput> | null
  }

  export type IntakeAuditLogOrderByWithRelationInput = {
    id?: SortOrder
    invoiceId?: SortOrderInput | SortOrder
    actor?: SortOrder
    action?: SortOrder
    field?: SortOrderInput | SortOrder
    oldValue?: SortOrderInput | SortOrder
    newValue?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    invoice?: IntakeInvoiceOrderByWithRelationInput
  }

  export type IntakeAuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: IntakeAuditLogWhereInput | IntakeAuditLogWhereInput[]
    OR?: IntakeAuditLogWhereInput[]
    NOT?: IntakeAuditLogWhereInput | IntakeAuditLogWhereInput[]
    invoiceId?: StringNullableFilter<"IntakeAuditLog"> | string | null
    actor?: StringFilter<"IntakeAuditLog"> | string
    action?: StringFilter<"IntakeAuditLog"> | string
    field?: StringNullableFilter<"IntakeAuditLog"> | string | null
    oldValue?: StringNullableFilter<"IntakeAuditLog"> | string | null
    newValue?: StringNullableFilter<"IntakeAuditLog"> | string | null
    createdAt?: DateTimeFilter<"IntakeAuditLog"> | Date | string
    invoice?: XOR<IntakeInvoiceNullableScalarRelationFilter, IntakeInvoiceWhereInput> | null
  }, "id">

  export type IntakeAuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    invoiceId?: SortOrderInput | SortOrder
    actor?: SortOrder
    action?: SortOrder
    field?: SortOrderInput | SortOrder
    oldValue?: SortOrderInput | SortOrder
    newValue?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: IntakeAuditLogCountOrderByAggregateInput
    _max?: IntakeAuditLogMaxOrderByAggregateInput
    _min?: IntakeAuditLogMinOrderByAggregateInput
  }

  export type IntakeAuditLogScalarWhereWithAggregatesInput = {
    AND?: IntakeAuditLogScalarWhereWithAggregatesInput | IntakeAuditLogScalarWhereWithAggregatesInput[]
    OR?: IntakeAuditLogScalarWhereWithAggregatesInput[]
    NOT?: IntakeAuditLogScalarWhereWithAggregatesInput | IntakeAuditLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"IntakeAuditLog"> | string
    invoiceId?: StringNullableWithAggregatesFilter<"IntakeAuditLog"> | string | null
    actor?: StringWithAggregatesFilter<"IntakeAuditLog"> | string
    action?: StringWithAggregatesFilter<"IntakeAuditLog"> | string
    field?: StringNullableWithAggregatesFilter<"IntakeAuditLog"> | string | null
    oldValue?: StringNullableWithAggregatesFilter<"IntakeAuditLog"> | string | null
    newValue?: StringNullableWithAggregatesFilter<"IntakeAuditLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"IntakeAuditLog"> | Date | string
  }

  export type IntakeSettingWhereInput = {
    AND?: IntakeSettingWhereInput | IntakeSettingWhereInput[]
    OR?: IntakeSettingWhereInput[]
    NOT?: IntakeSettingWhereInput | IntakeSettingWhereInput[]
    id?: IntFilter<"IntakeSetting"> | number
    defaultAccountCode?: StringFilter<"IntakeSetting"> | string
    defaultTaxType?: StringFilter<"IntakeSetting"> | string
    gstRate?: FloatFilter<"IntakeSetting"> | number
    confidenceThreshold?: FloatFilter<"IntakeSetting"> | number
    csvPreset?: StringFilter<"IntakeSetting"> | string
    csvDateFormat?: StringFilter<"IntakeSetting"> | string
    csvColumnMap?: StringFilter<"IntakeSetting"> | string
    retentionDays?: IntFilter<"IntakeSetting"> | number
  }

  export type IntakeSettingOrderByWithRelationInput = {
    id?: SortOrder
    defaultAccountCode?: SortOrder
    defaultTaxType?: SortOrder
    gstRate?: SortOrder
    confidenceThreshold?: SortOrder
    csvPreset?: SortOrder
    csvDateFormat?: SortOrder
    csvColumnMap?: SortOrder
    retentionDays?: SortOrder
  }

  export type IntakeSettingWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: IntakeSettingWhereInput | IntakeSettingWhereInput[]
    OR?: IntakeSettingWhereInput[]
    NOT?: IntakeSettingWhereInput | IntakeSettingWhereInput[]
    defaultAccountCode?: StringFilter<"IntakeSetting"> | string
    defaultTaxType?: StringFilter<"IntakeSetting"> | string
    gstRate?: FloatFilter<"IntakeSetting"> | number
    confidenceThreshold?: FloatFilter<"IntakeSetting"> | number
    csvPreset?: StringFilter<"IntakeSetting"> | string
    csvDateFormat?: StringFilter<"IntakeSetting"> | string
    csvColumnMap?: StringFilter<"IntakeSetting"> | string
    retentionDays?: IntFilter<"IntakeSetting"> | number
  }, "id">

  export type IntakeSettingOrderByWithAggregationInput = {
    id?: SortOrder
    defaultAccountCode?: SortOrder
    defaultTaxType?: SortOrder
    gstRate?: SortOrder
    confidenceThreshold?: SortOrder
    csvPreset?: SortOrder
    csvDateFormat?: SortOrder
    csvColumnMap?: SortOrder
    retentionDays?: SortOrder
    _count?: IntakeSettingCountOrderByAggregateInput
    _avg?: IntakeSettingAvgOrderByAggregateInput
    _max?: IntakeSettingMaxOrderByAggregateInput
    _min?: IntakeSettingMinOrderByAggregateInput
    _sum?: IntakeSettingSumOrderByAggregateInput
  }

  export type IntakeSettingScalarWhereWithAggregatesInput = {
    AND?: IntakeSettingScalarWhereWithAggregatesInput | IntakeSettingScalarWhereWithAggregatesInput[]
    OR?: IntakeSettingScalarWhereWithAggregatesInput[]
    NOT?: IntakeSettingScalarWhereWithAggregatesInput | IntakeSettingScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"IntakeSetting"> | number
    defaultAccountCode?: StringWithAggregatesFilter<"IntakeSetting"> | string
    defaultTaxType?: StringWithAggregatesFilter<"IntakeSetting"> | string
    gstRate?: FloatWithAggregatesFilter<"IntakeSetting"> | number
    confidenceThreshold?: FloatWithAggregatesFilter<"IntakeSetting"> | number
    csvPreset?: StringWithAggregatesFilter<"IntakeSetting"> | string
    csvDateFormat?: StringWithAggregatesFilter<"IntakeSetting"> | string
    csvColumnMap?: StringWithAggregatesFilter<"IntakeSetting"> | string
    retentionDays?: IntWithAggregatesFilter<"IntakeSetting"> | number
  }

  export type IntakeFileCreateInput = {
    id?: string
    storagePath: string
    sha256: string
    mimeType: string
    sizeBytes: number
    originalName: string
    isSample?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    invoices?: IntakeInvoiceCreateNestedManyWithoutFileInput
  }

  export type IntakeFileUncheckedCreateInput = {
    id?: string
    storagePath: string
    sha256: string
    mimeType: string
    sizeBytes: number
    originalName: string
    isSample?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    invoices?: IntakeInvoiceUncheckedCreateNestedManyWithoutFileInput
  }

  export type IntakeFileUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    storagePath?: StringFieldUpdateOperationsInput | string
    sha256?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    sizeBytes?: IntFieldUpdateOperationsInput | number
    originalName?: StringFieldUpdateOperationsInput | string
    isSample?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invoices?: IntakeInvoiceUpdateManyWithoutFileNestedInput
  }

  export type IntakeFileUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    storagePath?: StringFieldUpdateOperationsInput | string
    sha256?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    sizeBytes?: IntFieldUpdateOperationsInput | number
    originalName?: StringFieldUpdateOperationsInput | string
    isSample?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invoices?: IntakeInvoiceUncheckedUpdateManyWithoutFileNestedInput
  }

  export type IntakeFileCreateManyInput = {
    id?: string
    storagePath: string
    sha256: string
    mimeType: string
    sizeBytes: number
    originalName: string
    isSample?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type IntakeFileUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    storagePath?: StringFieldUpdateOperationsInput | string
    sha256?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    sizeBytes?: IntFieldUpdateOperationsInput | number
    originalName?: StringFieldUpdateOperationsInput | string
    isSample?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeFileUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    storagePath?: StringFieldUpdateOperationsInput | string
    sha256?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    sizeBytes?: IntFieldUpdateOperationsInput | number
    originalName?: StringFieldUpdateOperationsInput | string
    isSample?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeInvoiceCreateInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    file: IntakeFileCreateNestedOneWithoutInvoicesInput
    exports?: IntakeInvoiceExportCreateNestedManyWithoutInvoiceInput
    auditLogs?: IntakeAuditLogCreateNestedManyWithoutInvoiceInput
  }

  export type IntakeInvoiceUncheckedCreateInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    fileId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    exports?: IntakeInvoiceExportUncheckedCreateNestedManyWithoutInvoiceInput
    auditLogs?: IntakeAuditLogUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type IntakeInvoiceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    file?: IntakeFileUpdateOneRequiredWithoutInvoicesNestedInput
    exports?: IntakeInvoiceExportUpdateManyWithoutInvoiceNestedInput
    auditLogs?: IntakeAuditLogUpdateManyWithoutInvoiceNestedInput
  }

  export type IntakeInvoiceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    fileId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    exports?: IntakeInvoiceExportUncheckedUpdateManyWithoutInvoiceNestedInput
    auditLogs?: IntakeAuditLogUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type IntakeInvoiceCreateManyInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    fileId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IntakeInvoiceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeInvoiceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    fileId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeExportBatchCreateInput = {
    id?: string
    createdAt?: Date | string
    rowCount: number
    exports?: IntakeInvoiceExportCreateNestedManyWithoutBatchInput
  }

  export type IntakeExportBatchUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    rowCount: number
    exports?: IntakeInvoiceExportUncheckedCreateNestedManyWithoutBatchInput
  }

  export type IntakeExportBatchUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rowCount?: IntFieldUpdateOperationsInput | number
    exports?: IntakeInvoiceExportUpdateManyWithoutBatchNestedInput
  }

  export type IntakeExportBatchUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rowCount?: IntFieldUpdateOperationsInput | number
    exports?: IntakeInvoiceExportUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type IntakeExportBatchCreateManyInput = {
    id?: string
    createdAt?: Date | string
    rowCount: number
  }

  export type IntakeExportBatchUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rowCount?: IntFieldUpdateOperationsInput | number
  }

  export type IntakeExportBatchUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rowCount?: IntFieldUpdateOperationsInput | number
  }

  export type IntakeInvoiceExportCreateInput = {
    id?: string
    createdAt?: Date | string
    invoice: IntakeInvoiceCreateNestedOneWithoutExportsInput
    batch: IntakeExportBatchCreateNestedOneWithoutExportsInput
  }

  export type IntakeInvoiceExportUncheckedCreateInput = {
    id?: string
    invoiceId: string
    batchId: string
    createdAt?: Date | string
  }

  export type IntakeInvoiceExportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice?: IntakeInvoiceUpdateOneRequiredWithoutExportsNestedInput
    batch?: IntakeExportBatchUpdateOneRequiredWithoutExportsNestedInput
  }

  export type IntakeInvoiceExportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    batchId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeInvoiceExportCreateManyInput = {
    id?: string
    invoiceId: string
    batchId: string
    createdAt?: Date | string
  }

  export type IntakeInvoiceExportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeInvoiceExportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    batchId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeAuditLogCreateInput = {
    id?: string
    actor: string
    action: string
    field?: string | null
    oldValue?: string | null
    newValue?: string | null
    createdAt?: Date | string
    invoice?: IntakeInvoiceCreateNestedOneWithoutAuditLogsInput
  }

  export type IntakeAuditLogUncheckedCreateInput = {
    id?: string
    invoiceId?: string | null
    actor: string
    action: string
    field?: string | null
    oldValue?: string | null
    newValue?: string | null
    createdAt?: Date | string
  }

  export type IntakeAuditLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    actor?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    field?: NullableStringFieldUpdateOperationsInput | string | null
    oldValue?: NullableStringFieldUpdateOperationsInput | string | null
    newValue?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice?: IntakeInvoiceUpdateOneWithoutAuditLogsNestedInput
  }

  export type IntakeAuditLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: NullableStringFieldUpdateOperationsInput | string | null
    actor?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    field?: NullableStringFieldUpdateOperationsInput | string | null
    oldValue?: NullableStringFieldUpdateOperationsInput | string | null
    newValue?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeAuditLogCreateManyInput = {
    id?: string
    invoiceId?: string | null
    actor: string
    action: string
    field?: string | null
    oldValue?: string | null
    newValue?: string | null
    createdAt?: Date | string
  }

  export type IntakeAuditLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    actor?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    field?: NullableStringFieldUpdateOperationsInput | string | null
    oldValue?: NullableStringFieldUpdateOperationsInput | string | null
    newValue?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeAuditLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: NullableStringFieldUpdateOperationsInput | string | null
    actor?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    field?: NullableStringFieldUpdateOperationsInput | string | null
    oldValue?: NullableStringFieldUpdateOperationsInput | string | null
    newValue?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeSettingCreateInput = {
    id?: number
    defaultAccountCode?: string
    defaultTaxType?: string
    gstRate?: number
    confidenceThreshold?: number
    csvPreset?: string
    csvDateFormat?: string
    csvColumnMap?: string
    retentionDays?: number
  }

  export type IntakeSettingUncheckedCreateInput = {
    id?: number
    defaultAccountCode?: string
    defaultTaxType?: string
    gstRate?: number
    confidenceThreshold?: number
    csvPreset?: string
    csvDateFormat?: string
    csvColumnMap?: string
    retentionDays?: number
  }

  export type IntakeSettingUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    defaultAccountCode?: StringFieldUpdateOperationsInput | string
    defaultTaxType?: StringFieldUpdateOperationsInput | string
    gstRate?: FloatFieldUpdateOperationsInput | number
    confidenceThreshold?: FloatFieldUpdateOperationsInput | number
    csvPreset?: StringFieldUpdateOperationsInput | string
    csvDateFormat?: StringFieldUpdateOperationsInput | string
    csvColumnMap?: StringFieldUpdateOperationsInput | string
    retentionDays?: IntFieldUpdateOperationsInput | number
  }

  export type IntakeSettingUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    defaultAccountCode?: StringFieldUpdateOperationsInput | string
    defaultTaxType?: StringFieldUpdateOperationsInput | string
    gstRate?: FloatFieldUpdateOperationsInput | number
    confidenceThreshold?: FloatFieldUpdateOperationsInput | number
    csvPreset?: StringFieldUpdateOperationsInput | string
    csvDateFormat?: StringFieldUpdateOperationsInput | string
    csvColumnMap?: StringFieldUpdateOperationsInput | string
    retentionDays?: IntFieldUpdateOperationsInput | number
  }

  export type IntakeSettingCreateManyInput = {
    id?: number
    defaultAccountCode?: string
    defaultTaxType?: string
    gstRate?: number
    confidenceThreshold?: number
    csvPreset?: string
    csvDateFormat?: string
    csvColumnMap?: string
    retentionDays?: number
  }

  export type IntakeSettingUpdateManyMutationInput = {
    id?: IntFieldUpdateOperationsInput | number
    defaultAccountCode?: StringFieldUpdateOperationsInput | string
    defaultTaxType?: StringFieldUpdateOperationsInput | string
    gstRate?: FloatFieldUpdateOperationsInput | number
    confidenceThreshold?: FloatFieldUpdateOperationsInput | number
    csvPreset?: StringFieldUpdateOperationsInput | string
    csvDateFormat?: StringFieldUpdateOperationsInput | string
    csvColumnMap?: StringFieldUpdateOperationsInput | string
    retentionDays?: IntFieldUpdateOperationsInput | number
  }

  export type IntakeSettingUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    defaultAccountCode?: StringFieldUpdateOperationsInput | string
    defaultTaxType?: StringFieldUpdateOperationsInput | string
    gstRate?: FloatFieldUpdateOperationsInput | number
    confidenceThreshold?: FloatFieldUpdateOperationsInput | number
    csvPreset?: StringFieldUpdateOperationsInput | string
    csvDateFormat?: StringFieldUpdateOperationsInput | string
    csvColumnMap?: StringFieldUpdateOperationsInput | string
    retentionDays?: IntFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type IntakeInvoiceListRelationFilter = {
    every?: IntakeInvoiceWhereInput
    some?: IntakeInvoiceWhereInput
    none?: IntakeInvoiceWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type IntakeInvoiceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type IntakeFileCountOrderByAggregateInput = {
    id?: SortOrder
    storagePath?: SortOrder
    sha256?: SortOrder
    mimeType?: SortOrder
    sizeBytes?: SortOrder
    originalName?: SortOrder
    isSample?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type IntakeFileAvgOrderByAggregateInput = {
    sizeBytes?: SortOrder
  }

  export type IntakeFileMaxOrderByAggregateInput = {
    id?: SortOrder
    storagePath?: SortOrder
    sha256?: SortOrder
    mimeType?: SortOrder
    sizeBytes?: SortOrder
    originalName?: SortOrder
    isSample?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type IntakeFileMinOrderByAggregateInput = {
    id?: SortOrder
    storagePath?: SortOrder
    sha256?: SortOrder
    mimeType?: SortOrder
    sizeBytes?: SortOrder
    originalName?: SortOrder
    isSample?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type IntakeFileSumOrderByAggregateInput = {
    sizeBytes?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type IntakeFileScalarRelationFilter = {
    is?: IntakeFileWhereInput
    isNot?: IntakeFileWhereInput
  }

  export type IntakeInvoiceExportListRelationFilter = {
    every?: IntakeInvoiceExportWhereInput
    some?: IntakeInvoiceExportWhereInput
    none?: IntakeInvoiceExportWhereInput
  }

  export type IntakeAuditLogListRelationFilter = {
    every?: IntakeAuditLogWhereInput
    some?: IntakeAuditLogWhereInput
    none?: IntakeAuditLogWhereInput
  }

  export type IntakeInvoiceExportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type IntakeAuditLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type IntakeInvoiceCountOrderByAggregateInput = {
    id?: SortOrder
    status?: SortOrder
    supplierName?: SortOrder
    supplierAbn?: SortOrder
    invoiceNumber?: SortOrder
    invoiceDate?: SortOrder
    dueDate?: SortOrder
    currency?: SortOrder
    lineItems?: SortOrder
    subtotal?: SortOrder
    gstAmount?: SortOrder
    total?: SortOrder
    notes?: SortOrder
    fieldConfidence?: SortOrder
    flags?: SortOrder
    sessionId?: SortOrder
    fileId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IntakeInvoiceAvgOrderByAggregateInput = {
    subtotal?: SortOrder
    gstAmount?: SortOrder
    total?: SortOrder
  }

  export type IntakeInvoiceMaxOrderByAggregateInput = {
    id?: SortOrder
    status?: SortOrder
    supplierName?: SortOrder
    supplierAbn?: SortOrder
    invoiceNumber?: SortOrder
    invoiceDate?: SortOrder
    dueDate?: SortOrder
    currency?: SortOrder
    lineItems?: SortOrder
    subtotal?: SortOrder
    gstAmount?: SortOrder
    total?: SortOrder
    notes?: SortOrder
    fieldConfidence?: SortOrder
    flags?: SortOrder
    sessionId?: SortOrder
    fileId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IntakeInvoiceMinOrderByAggregateInput = {
    id?: SortOrder
    status?: SortOrder
    supplierName?: SortOrder
    supplierAbn?: SortOrder
    invoiceNumber?: SortOrder
    invoiceDate?: SortOrder
    dueDate?: SortOrder
    currency?: SortOrder
    lineItems?: SortOrder
    subtotal?: SortOrder
    gstAmount?: SortOrder
    total?: SortOrder
    notes?: SortOrder
    fieldConfidence?: SortOrder
    flags?: SortOrder
    sessionId?: SortOrder
    fileId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IntakeInvoiceSumOrderByAggregateInput = {
    subtotal?: SortOrder
    gstAmount?: SortOrder
    total?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type IntakeExportBatchCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    rowCount?: SortOrder
  }

  export type IntakeExportBatchAvgOrderByAggregateInput = {
    rowCount?: SortOrder
  }

  export type IntakeExportBatchMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    rowCount?: SortOrder
  }

  export type IntakeExportBatchMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    rowCount?: SortOrder
  }

  export type IntakeExportBatchSumOrderByAggregateInput = {
    rowCount?: SortOrder
  }

  export type IntakeInvoiceScalarRelationFilter = {
    is?: IntakeInvoiceWhereInput
    isNot?: IntakeInvoiceWhereInput
  }

  export type IntakeExportBatchScalarRelationFilter = {
    is?: IntakeExportBatchWhereInput
    isNot?: IntakeExportBatchWhereInput
  }

  export type IntakeInvoiceExportCountOrderByAggregateInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
  }

  export type IntakeInvoiceExportMaxOrderByAggregateInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
  }

  export type IntakeInvoiceExportMinOrderByAggregateInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
  }

  export type IntakeInvoiceNullableScalarRelationFilter = {
    is?: IntakeInvoiceWhereInput | null
    isNot?: IntakeInvoiceWhereInput | null
  }

  export type IntakeAuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    actor?: SortOrder
    action?: SortOrder
    field?: SortOrder
    oldValue?: SortOrder
    newValue?: SortOrder
    createdAt?: SortOrder
  }

  export type IntakeAuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    actor?: SortOrder
    action?: SortOrder
    field?: SortOrder
    oldValue?: SortOrder
    newValue?: SortOrder
    createdAt?: SortOrder
  }

  export type IntakeAuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    invoiceId?: SortOrder
    actor?: SortOrder
    action?: SortOrder
    field?: SortOrder
    oldValue?: SortOrder
    newValue?: SortOrder
    createdAt?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type IntakeSettingCountOrderByAggregateInput = {
    id?: SortOrder
    defaultAccountCode?: SortOrder
    defaultTaxType?: SortOrder
    gstRate?: SortOrder
    confidenceThreshold?: SortOrder
    csvPreset?: SortOrder
    csvDateFormat?: SortOrder
    csvColumnMap?: SortOrder
    retentionDays?: SortOrder
  }

  export type IntakeSettingAvgOrderByAggregateInput = {
    id?: SortOrder
    gstRate?: SortOrder
    confidenceThreshold?: SortOrder
    retentionDays?: SortOrder
  }

  export type IntakeSettingMaxOrderByAggregateInput = {
    id?: SortOrder
    defaultAccountCode?: SortOrder
    defaultTaxType?: SortOrder
    gstRate?: SortOrder
    confidenceThreshold?: SortOrder
    csvPreset?: SortOrder
    csvDateFormat?: SortOrder
    csvColumnMap?: SortOrder
    retentionDays?: SortOrder
  }

  export type IntakeSettingMinOrderByAggregateInput = {
    id?: SortOrder
    defaultAccountCode?: SortOrder
    defaultTaxType?: SortOrder
    gstRate?: SortOrder
    confidenceThreshold?: SortOrder
    csvPreset?: SortOrder
    csvDateFormat?: SortOrder
    csvColumnMap?: SortOrder
    retentionDays?: SortOrder
  }

  export type IntakeSettingSumOrderByAggregateInput = {
    id?: SortOrder
    gstRate?: SortOrder
    confidenceThreshold?: SortOrder
    retentionDays?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type IntakeInvoiceCreateNestedManyWithoutFileInput = {
    create?: XOR<IntakeInvoiceCreateWithoutFileInput, IntakeInvoiceUncheckedCreateWithoutFileInput> | IntakeInvoiceCreateWithoutFileInput[] | IntakeInvoiceUncheckedCreateWithoutFileInput[]
    connectOrCreate?: IntakeInvoiceCreateOrConnectWithoutFileInput | IntakeInvoiceCreateOrConnectWithoutFileInput[]
    createMany?: IntakeInvoiceCreateManyFileInputEnvelope
    connect?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
  }

  export type IntakeInvoiceUncheckedCreateNestedManyWithoutFileInput = {
    create?: XOR<IntakeInvoiceCreateWithoutFileInput, IntakeInvoiceUncheckedCreateWithoutFileInput> | IntakeInvoiceCreateWithoutFileInput[] | IntakeInvoiceUncheckedCreateWithoutFileInput[]
    connectOrCreate?: IntakeInvoiceCreateOrConnectWithoutFileInput | IntakeInvoiceCreateOrConnectWithoutFileInput[]
    createMany?: IntakeInvoiceCreateManyFileInputEnvelope
    connect?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntakeInvoiceUpdateManyWithoutFileNestedInput = {
    create?: XOR<IntakeInvoiceCreateWithoutFileInput, IntakeInvoiceUncheckedCreateWithoutFileInput> | IntakeInvoiceCreateWithoutFileInput[] | IntakeInvoiceUncheckedCreateWithoutFileInput[]
    connectOrCreate?: IntakeInvoiceCreateOrConnectWithoutFileInput | IntakeInvoiceCreateOrConnectWithoutFileInput[]
    upsert?: IntakeInvoiceUpsertWithWhereUniqueWithoutFileInput | IntakeInvoiceUpsertWithWhereUniqueWithoutFileInput[]
    createMany?: IntakeInvoiceCreateManyFileInputEnvelope
    set?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
    disconnect?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
    delete?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
    connect?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
    update?: IntakeInvoiceUpdateWithWhereUniqueWithoutFileInput | IntakeInvoiceUpdateWithWhereUniqueWithoutFileInput[]
    updateMany?: IntakeInvoiceUpdateManyWithWhereWithoutFileInput | IntakeInvoiceUpdateManyWithWhereWithoutFileInput[]
    deleteMany?: IntakeInvoiceScalarWhereInput | IntakeInvoiceScalarWhereInput[]
  }

  export type IntakeInvoiceUncheckedUpdateManyWithoutFileNestedInput = {
    create?: XOR<IntakeInvoiceCreateWithoutFileInput, IntakeInvoiceUncheckedCreateWithoutFileInput> | IntakeInvoiceCreateWithoutFileInput[] | IntakeInvoiceUncheckedCreateWithoutFileInput[]
    connectOrCreate?: IntakeInvoiceCreateOrConnectWithoutFileInput | IntakeInvoiceCreateOrConnectWithoutFileInput[]
    upsert?: IntakeInvoiceUpsertWithWhereUniqueWithoutFileInput | IntakeInvoiceUpsertWithWhereUniqueWithoutFileInput[]
    createMany?: IntakeInvoiceCreateManyFileInputEnvelope
    set?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
    disconnect?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
    delete?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
    connect?: IntakeInvoiceWhereUniqueInput | IntakeInvoiceWhereUniqueInput[]
    update?: IntakeInvoiceUpdateWithWhereUniqueWithoutFileInput | IntakeInvoiceUpdateWithWhereUniqueWithoutFileInput[]
    updateMany?: IntakeInvoiceUpdateManyWithWhereWithoutFileInput | IntakeInvoiceUpdateManyWithWhereWithoutFileInput[]
    deleteMany?: IntakeInvoiceScalarWhereInput | IntakeInvoiceScalarWhereInput[]
  }

  export type IntakeFileCreateNestedOneWithoutInvoicesInput = {
    create?: XOR<IntakeFileCreateWithoutInvoicesInput, IntakeFileUncheckedCreateWithoutInvoicesInput>
    connectOrCreate?: IntakeFileCreateOrConnectWithoutInvoicesInput
    connect?: IntakeFileWhereUniqueInput
  }

  export type IntakeInvoiceExportCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<IntakeInvoiceExportCreateWithoutInvoiceInput, IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput> | IntakeInvoiceExportCreateWithoutInvoiceInput[] | IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: IntakeInvoiceExportCreateOrConnectWithoutInvoiceInput | IntakeInvoiceExportCreateOrConnectWithoutInvoiceInput[]
    createMany?: IntakeInvoiceExportCreateManyInvoiceInputEnvelope
    connect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
  }

  export type IntakeAuditLogCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<IntakeAuditLogCreateWithoutInvoiceInput, IntakeAuditLogUncheckedCreateWithoutInvoiceInput> | IntakeAuditLogCreateWithoutInvoiceInput[] | IntakeAuditLogUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: IntakeAuditLogCreateOrConnectWithoutInvoiceInput | IntakeAuditLogCreateOrConnectWithoutInvoiceInput[]
    createMany?: IntakeAuditLogCreateManyInvoiceInputEnvelope
    connect?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
  }

  export type IntakeInvoiceExportUncheckedCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<IntakeInvoiceExportCreateWithoutInvoiceInput, IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput> | IntakeInvoiceExportCreateWithoutInvoiceInput[] | IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: IntakeInvoiceExportCreateOrConnectWithoutInvoiceInput | IntakeInvoiceExportCreateOrConnectWithoutInvoiceInput[]
    createMany?: IntakeInvoiceExportCreateManyInvoiceInputEnvelope
    connect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
  }

  export type IntakeAuditLogUncheckedCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<IntakeAuditLogCreateWithoutInvoiceInput, IntakeAuditLogUncheckedCreateWithoutInvoiceInput> | IntakeAuditLogCreateWithoutInvoiceInput[] | IntakeAuditLogUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: IntakeAuditLogCreateOrConnectWithoutInvoiceInput | IntakeAuditLogCreateOrConnectWithoutInvoiceInput[]
    createMany?: IntakeAuditLogCreateManyInvoiceInputEnvelope
    connect?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type IntakeFileUpdateOneRequiredWithoutInvoicesNestedInput = {
    create?: XOR<IntakeFileCreateWithoutInvoicesInput, IntakeFileUncheckedCreateWithoutInvoicesInput>
    connectOrCreate?: IntakeFileCreateOrConnectWithoutInvoicesInput
    upsert?: IntakeFileUpsertWithoutInvoicesInput
    connect?: IntakeFileWhereUniqueInput
    update?: XOR<XOR<IntakeFileUpdateToOneWithWhereWithoutInvoicesInput, IntakeFileUpdateWithoutInvoicesInput>, IntakeFileUncheckedUpdateWithoutInvoicesInput>
  }

  export type IntakeInvoiceExportUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<IntakeInvoiceExportCreateWithoutInvoiceInput, IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput> | IntakeInvoiceExportCreateWithoutInvoiceInput[] | IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: IntakeInvoiceExportCreateOrConnectWithoutInvoiceInput | IntakeInvoiceExportCreateOrConnectWithoutInvoiceInput[]
    upsert?: IntakeInvoiceExportUpsertWithWhereUniqueWithoutInvoiceInput | IntakeInvoiceExportUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: IntakeInvoiceExportCreateManyInvoiceInputEnvelope
    set?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    disconnect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    delete?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    connect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    update?: IntakeInvoiceExportUpdateWithWhereUniqueWithoutInvoiceInput | IntakeInvoiceExportUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: IntakeInvoiceExportUpdateManyWithWhereWithoutInvoiceInput | IntakeInvoiceExportUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: IntakeInvoiceExportScalarWhereInput | IntakeInvoiceExportScalarWhereInput[]
  }

  export type IntakeAuditLogUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<IntakeAuditLogCreateWithoutInvoiceInput, IntakeAuditLogUncheckedCreateWithoutInvoiceInput> | IntakeAuditLogCreateWithoutInvoiceInput[] | IntakeAuditLogUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: IntakeAuditLogCreateOrConnectWithoutInvoiceInput | IntakeAuditLogCreateOrConnectWithoutInvoiceInput[]
    upsert?: IntakeAuditLogUpsertWithWhereUniqueWithoutInvoiceInput | IntakeAuditLogUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: IntakeAuditLogCreateManyInvoiceInputEnvelope
    set?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
    disconnect?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
    delete?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
    connect?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
    update?: IntakeAuditLogUpdateWithWhereUniqueWithoutInvoiceInput | IntakeAuditLogUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: IntakeAuditLogUpdateManyWithWhereWithoutInvoiceInput | IntakeAuditLogUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: IntakeAuditLogScalarWhereInput | IntakeAuditLogScalarWhereInput[]
  }

  export type IntakeInvoiceExportUncheckedUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<IntakeInvoiceExportCreateWithoutInvoiceInput, IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput> | IntakeInvoiceExportCreateWithoutInvoiceInput[] | IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: IntakeInvoiceExportCreateOrConnectWithoutInvoiceInput | IntakeInvoiceExportCreateOrConnectWithoutInvoiceInput[]
    upsert?: IntakeInvoiceExportUpsertWithWhereUniqueWithoutInvoiceInput | IntakeInvoiceExportUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: IntakeInvoiceExportCreateManyInvoiceInputEnvelope
    set?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    disconnect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    delete?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    connect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    update?: IntakeInvoiceExportUpdateWithWhereUniqueWithoutInvoiceInput | IntakeInvoiceExportUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: IntakeInvoiceExportUpdateManyWithWhereWithoutInvoiceInput | IntakeInvoiceExportUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: IntakeInvoiceExportScalarWhereInput | IntakeInvoiceExportScalarWhereInput[]
  }

  export type IntakeAuditLogUncheckedUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<IntakeAuditLogCreateWithoutInvoiceInput, IntakeAuditLogUncheckedCreateWithoutInvoiceInput> | IntakeAuditLogCreateWithoutInvoiceInput[] | IntakeAuditLogUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: IntakeAuditLogCreateOrConnectWithoutInvoiceInput | IntakeAuditLogCreateOrConnectWithoutInvoiceInput[]
    upsert?: IntakeAuditLogUpsertWithWhereUniqueWithoutInvoiceInput | IntakeAuditLogUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: IntakeAuditLogCreateManyInvoiceInputEnvelope
    set?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
    disconnect?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
    delete?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
    connect?: IntakeAuditLogWhereUniqueInput | IntakeAuditLogWhereUniqueInput[]
    update?: IntakeAuditLogUpdateWithWhereUniqueWithoutInvoiceInput | IntakeAuditLogUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: IntakeAuditLogUpdateManyWithWhereWithoutInvoiceInput | IntakeAuditLogUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: IntakeAuditLogScalarWhereInput | IntakeAuditLogScalarWhereInput[]
  }

  export type IntakeInvoiceExportCreateNestedManyWithoutBatchInput = {
    create?: XOR<IntakeInvoiceExportCreateWithoutBatchInput, IntakeInvoiceExportUncheckedCreateWithoutBatchInput> | IntakeInvoiceExportCreateWithoutBatchInput[] | IntakeInvoiceExportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: IntakeInvoiceExportCreateOrConnectWithoutBatchInput | IntakeInvoiceExportCreateOrConnectWithoutBatchInput[]
    createMany?: IntakeInvoiceExportCreateManyBatchInputEnvelope
    connect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
  }

  export type IntakeInvoiceExportUncheckedCreateNestedManyWithoutBatchInput = {
    create?: XOR<IntakeInvoiceExportCreateWithoutBatchInput, IntakeInvoiceExportUncheckedCreateWithoutBatchInput> | IntakeInvoiceExportCreateWithoutBatchInput[] | IntakeInvoiceExportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: IntakeInvoiceExportCreateOrConnectWithoutBatchInput | IntakeInvoiceExportCreateOrConnectWithoutBatchInput[]
    createMany?: IntakeInvoiceExportCreateManyBatchInputEnvelope
    connect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
  }

  export type IntakeInvoiceExportUpdateManyWithoutBatchNestedInput = {
    create?: XOR<IntakeInvoiceExportCreateWithoutBatchInput, IntakeInvoiceExportUncheckedCreateWithoutBatchInput> | IntakeInvoiceExportCreateWithoutBatchInput[] | IntakeInvoiceExportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: IntakeInvoiceExportCreateOrConnectWithoutBatchInput | IntakeInvoiceExportCreateOrConnectWithoutBatchInput[]
    upsert?: IntakeInvoiceExportUpsertWithWhereUniqueWithoutBatchInput | IntakeInvoiceExportUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: IntakeInvoiceExportCreateManyBatchInputEnvelope
    set?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    disconnect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    delete?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    connect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    update?: IntakeInvoiceExportUpdateWithWhereUniqueWithoutBatchInput | IntakeInvoiceExportUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: IntakeInvoiceExportUpdateManyWithWhereWithoutBatchInput | IntakeInvoiceExportUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: IntakeInvoiceExportScalarWhereInput | IntakeInvoiceExportScalarWhereInput[]
  }

  export type IntakeInvoiceExportUncheckedUpdateManyWithoutBatchNestedInput = {
    create?: XOR<IntakeInvoiceExportCreateWithoutBatchInput, IntakeInvoiceExportUncheckedCreateWithoutBatchInput> | IntakeInvoiceExportCreateWithoutBatchInput[] | IntakeInvoiceExportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: IntakeInvoiceExportCreateOrConnectWithoutBatchInput | IntakeInvoiceExportCreateOrConnectWithoutBatchInput[]
    upsert?: IntakeInvoiceExportUpsertWithWhereUniqueWithoutBatchInput | IntakeInvoiceExportUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: IntakeInvoiceExportCreateManyBatchInputEnvelope
    set?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    disconnect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    delete?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    connect?: IntakeInvoiceExportWhereUniqueInput | IntakeInvoiceExportWhereUniqueInput[]
    update?: IntakeInvoiceExportUpdateWithWhereUniqueWithoutBatchInput | IntakeInvoiceExportUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: IntakeInvoiceExportUpdateManyWithWhereWithoutBatchInput | IntakeInvoiceExportUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: IntakeInvoiceExportScalarWhereInput | IntakeInvoiceExportScalarWhereInput[]
  }

  export type IntakeInvoiceCreateNestedOneWithoutExportsInput = {
    create?: XOR<IntakeInvoiceCreateWithoutExportsInput, IntakeInvoiceUncheckedCreateWithoutExportsInput>
    connectOrCreate?: IntakeInvoiceCreateOrConnectWithoutExportsInput
    connect?: IntakeInvoiceWhereUniqueInput
  }

  export type IntakeExportBatchCreateNestedOneWithoutExportsInput = {
    create?: XOR<IntakeExportBatchCreateWithoutExportsInput, IntakeExportBatchUncheckedCreateWithoutExportsInput>
    connectOrCreate?: IntakeExportBatchCreateOrConnectWithoutExportsInput
    connect?: IntakeExportBatchWhereUniqueInput
  }

  export type IntakeInvoiceUpdateOneRequiredWithoutExportsNestedInput = {
    create?: XOR<IntakeInvoiceCreateWithoutExportsInput, IntakeInvoiceUncheckedCreateWithoutExportsInput>
    connectOrCreate?: IntakeInvoiceCreateOrConnectWithoutExportsInput
    upsert?: IntakeInvoiceUpsertWithoutExportsInput
    connect?: IntakeInvoiceWhereUniqueInput
    update?: XOR<XOR<IntakeInvoiceUpdateToOneWithWhereWithoutExportsInput, IntakeInvoiceUpdateWithoutExportsInput>, IntakeInvoiceUncheckedUpdateWithoutExportsInput>
  }

  export type IntakeExportBatchUpdateOneRequiredWithoutExportsNestedInput = {
    create?: XOR<IntakeExportBatchCreateWithoutExportsInput, IntakeExportBatchUncheckedCreateWithoutExportsInput>
    connectOrCreate?: IntakeExportBatchCreateOrConnectWithoutExportsInput
    upsert?: IntakeExportBatchUpsertWithoutExportsInput
    connect?: IntakeExportBatchWhereUniqueInput
    update?: XOR<XOR<IntakeExportBatchUpdateToOneWithWhereWithoutExportsInput, IntakeExportBatchUpdateWithoutExportsInput>, IntakeExportBatchUncheckedUpdateWithoutExportsInput>
  }

  export type IntakeInvoiceCreateNestedOneWithoutAuditLogsInput = {
    create?: XOR<IntakeInvoiceCreateWithoutAuditLogsInput, IntakeInvoiceUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: IntakeInvoiceCreateOrConnectWithoutAuditLogsInput
    connect?: IntakeInvoiceWhereUniqueInput
  }

  export type IntakeInvoiceUpdateOneWithoutAuditLogsNestedInput = {
    create?: XOR<IntakeInvoiceCreateWithoutAuditLogsInput, IntakeInvoiceUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: IntakeInvoiceCreateOrConnectWithoutAuditLogsInput
    upsert?: IntakeInvoiceUpsertWithoutAuditLogsInput
    disconnect?: IntakeInvoiceWhereInput | boolean
    delete?: IntakeInvoiceWhereInput | boolean
    connect?: IntakeInvoiceWhereUniqueInput
    update?: XOR<XOR<IntakeInvoiceUpdateToOneWithWhereWithoutAuditLogsInput, IntakeInvoiceUpdateWithoutAuditLogsInput>, IntakeInvoiceUncheckedUpdateWithoutAuditLogsInput>
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type IntakeInvoiceCreateWithoutFileInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    exports?: IntakeInvoiceExportCreateNestedManyWithoutInvoiceInput
    auditLogs?: IntakeAuditLogCreateNestedManyWithoutInvoiceInput
  }

  export type IntakeInvoiceUncheckedCreateWithoutFileInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    exports?: IntakeInvoiceExportUncheckedCreateNestedManyWithoutInvoiceInput
    auditLogs?: IntakeAuditLogUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type IntakeInvoiceCreateOrConnectWithoutFileInput = {
    where: IntakeInvoiceWhereUniqueInput
    create: XOR<IntakeInvoiceCreateWithoutFileInput, IntakeInvoiceUncheckedCreateWithoutFileInput>
  }

  export type IntakeInvoiceCreateManyFileInputEnvelope = {
    data: IntakeInvoiceCreateManyFileInput | IntakeInvoiceCreateManyFileInput[]
  }

  export type IntakeInvoiceUpsertWithWhereUniqueWithoutFileInput = {
    where: IntakeInvoiceWhereUniqueInput
    update: XOR<IntakeInvoiceUpdateWithoutFileInput, IntakeInvoiceUncheckedUpdateWithoutFileInput>
    create: XOR<IntakeInvoiceCreateWithoutFileInput, IntakeInvoiceUncheckedCreateWithoutFileInput>
  }

  export type IntakeInvoiceUpdateWithWhereUniqueWithoutFileInput = {
    where: IntakeInvoiceWhereUniqueInput
    data: XOR<IntakeInvoiceUpdateWithoutFileInput, IntakeInvoiceUncheckedUpdateWithoutFileInput>
  }

  export type IntakeInvoiceUpdateManyWithWhereWithoutFileInput = {
    where: IntakeInvoiceScalarWhereInput
    data: XOR<IntakeInvoiceUpdateManyMutationInput, IntakeInvoiceUncheckedUpdateManyWithoutFileInput>
  }

  export type IntakeInvoiceScalarWhereInput = {
    AND?: IntakeInvoiceScalarWhereInput | IntakeInvoiceScalarWhereInput[]
    OR?: IntakeInvoiceScalarWhereInput[]
    NOT?: IntakeInvoiceScalarWhereInput | IntakeInvoiceScalarWhereInput[]
    id?: StringFilter<"IntakeInvoice"> | string
    status?: StringFilter<"IntakeInvoice"> | string
    supplierName?: StringNullableFilter<"IntakeInvoice"> | string | null
    supplierAbn?: StringNullableFilter<"IntakeInvoice"> | string | null
    invoiceNumber?: StringNullableFilter<"IntakeInvoice"> | string | null
    invoiceDate?: DateTimeNullableFilter<"IntakeInvoice"> | Date | string | null
    dueDate?: DateTimeNullableFilter<"IntakeInvoice"> | Date | string | null
    currency?: StringNullableFilter<"IntakeInvoice"> | string | null
    lineItems?: StringFilter<"IntakeInvoice"> | string
    subtotal?: FloatNullableFilter<"IntakeInvoice"> | number | null
    gstAmount?: FloatNullableFilter<"IntakeInvoice"> | number | null
    total?: FloatNullableFilter<"IntakeInvoice"> | number | null
    notes?: StringNullableFilter<"IntakeInvoice"> | string | null
    fieldConfidence?: StringFilter<"IntakeInvoice"> | string
    flags?: StringFilter<"IntakeInvoice"> | string
    sessionId?: StringNullableFilter<"IntakeInvoice"> | string | null
    fileId?: StringFilter<"IntakeInvoice"> | string
    createdAt?: DateTimeFilter<"IntakeInvoice"> | Date | string
    updatedAt?: DateTimeFilter<"IntakeInvoice"> | Date | string
  }

  export type IntakeFileCreateWithoutInvoicesInput = {
    id?: string
    storagePath: string
    sha256: string
    mimeType: string
    sizeBytes: number
    originalName: string
    isSample?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type IntakeFileUncheckedCreateWithoutInvoicesInput = {
    id?: string
    storagePath: string
    sha256: string
    mimeType: string
    sizeBytes: number
    originalName: string
    isSample?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type IntakeFileCreateOrConnectWithoutInvoicesInput = {
    where: IntakeFileWhereUniqueInput
    create: XOR<IntakeFileCreateWithoutInvoicesInput, IntakeFileUncheckedCreateWithoutInvoicesInput>
  }

  export type IntakeInvoiceExportCreateWithoutInvoiceInput = {
    id?: string
    createdAt?: Date | string
    batch: IntakeExportBatchCreateNestedOneWithoutExportsInput
  }

  export type IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput = {
    id?: string
    batchId: string
    createdAt?: Date | string
  }

  export type IntakeInvoiceExportCreateOrConnectWithoutInvoiceInput = {
    where: IntakeInvoiceExportWhereUniqueInput
    create: XOR<IntakeInvoiceExportCreateWithoutInvoiceInput, IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput>
  }

  export type IntakeInvoiceExportCreateManyInvoiceInputEnvelope = {
    data: IntakeInvoiceExportCreateManyInvoiceInput | IntakeInvoiceExportCreateManyInvoiceInput[]
  }

  export type IntakeAuditLogCreateWithoutInvoiceInput = {
    id?: string
    actor: string
    action: string
    field?: string | null
    oldValue?: string | null
    newValue?: string | null
    createdAt?: Date | string
  }

  export type IntakeAuditLogUncheckedCreateWithoutInvoiceInput = {
    id?: string
    actor: string
    action: string
    field?: string | null
    oldValue?: string | null
    newValue?: string | null
    createdAt?: Date | string
  }

  export type IntakeAuditLogCreateOrConnectWithoutInvoiceInput = {
    where: IntakeAuditLogWhereUniqueInput
    create: XOR<IntakeAuditLogCreateWithoutInvoiceInput, IntakeAuditLogUncheckedCreateWithoutInvoiceInput>
  }

  export type IntakeAuditLogCreateManyInvoiceInputEnvelope = {
    data: IntakeAuditLogCreateManyInvoiceInput | IntakeAuditLogCreateManyInvoiceInput[]
  }

  export type IntakeFileUpsertWithoutInvoicesInput = {
    update: XOR<IntakeFileUpdateWithoutInvoicesInput, IntakeFileUncheckedUpdateWithoutInvoicesInput>
    create: XOR<IntakeFileCreateWithoutInvoicesInput, IntakeFileUncheckedCreateWithoutInvoicesInput>
    where?: IntakeFileWhereInput
  }

  export type IntakeFileUpdateToOneWithWhereWithoutInvoicesInput = {
    where?: IntakeFileWhereInput
    data: XOR<IntakeFileUpdateWithoutInvoicesInput, IntakeFileUncheckedUpdateWithoutInvoicesInput>
  }

  export type IntakeFileUpdateWithoutInvoicesInput = {
    id?: StringFieldUpdateOperationsInput | string
    storagePath?: StringFieldUpdateOperationsInput | string
    sha256?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    sizeBytes?: IntFieldUpdateOperationsInput | number
    originalName?: StringFieldUpdateOperationsInput | string
    isSample?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeFileUncheckedUpdateWithoutInvoicesInput = {
    id?: StringFieldUpdateOperationsInput | string
    storagePath?: StringFieldUpdateOperationsInput | string
    sha256?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    sizeBytes?: IntFieldUpdateOperationsInput | number
    originalName?: StringFieldUpdateOperationsInput | string
    isSample?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeInvoiceExportUpsertWithWhereUniqueWithoutInvoiceInput = {
    where: IntakeInvoiceExportWhereUniqueInput
    update: XOR<IntakeInvoiceExportUpdateWithoutInvoiceInput, IntakeInvoiceExportUncheckedUpdateWithoutInvoiceInput>
    create: XOR<IntakeInvoiceExportCreateWithoutInvoiceInput, IntakeInvoiceExportUncheckedCreateWithoutInvoiceInput>
  }

  export type IntakeInvoiceExportUpdateWithWhereUniqueWithoutInvoiceInput = {
    where: IntakeInvoiceExportWhereUniqueInput
    data: XOR<IntakeInvoiceExportUpdateWithoutInvoiceInput, IntakeInvoiceExportUncheckedUpdateWithoutInvoiceInput>
  }

  export type IntakeInvoiceExportUpdateManyWithWhereWithoutInvoiceInput = {
    where: IntakeInvoiceExportScalarWhereInput
    data: XOR<IntakeInvoiceExportUpdateManyMutationInput, IntakeInvoiceExportUncheckedUpdateManyWithoutInvoiceInput>
  }

  export type IntakeInvoiceExportScalarWhereInput = {
    AND?: IntakeInvoiceExportScalarWhereInput | IntakeInvoiceExportScalarWhereInput[]
    OR?: IntakeInvoiceExportScalarWhereInput[]
    NOT?: IntakeInvoiceExportScalarWhereInput | IntakeInvoiceExportScalarWhereInput[]
    id?: StringFilter<"IntakeInvoiceExport"> | string
    invoiceId?: StringFilter<"IntakeInvoiceExport"> | string
    batchId?: StringFilter<"IntakeInvoiceExport"> | string
    createdAt?: DateTimeFilter<"IntakeInvoiceExport"> | Date | string
  }

  export type IntakeAuditLogUpsertWithWhereUniqueWithoutInvoiceInput = {
    where: IntakeAuditLogWhereUniqueInput
    update: XOR<IntakeAuditLogUpdateWithoutInvoiceInput, IntakeAuditLogUncheckedUpdateWithoutInvoiceInput>
    create: XOR<IntakeAuditLogCreateWithoutInvoiceInput, IntakeAuditLogUncheckedCreateWithoutInvoiceInput>
  }

  export type IntakeAuditLogUpdateWithWhereUniqueWithoutInvoiceInput = {
    where: IntakeAuditLogWhereUniqueInput
    data: XOR<IntakeAuditLogUpdateWithoutInvoiceInput, IntakeAuditLogUncheckedUpdateWithoutInvoiceInput>
  }

  export type IntakeAuditLogUpdateManyWithWhereWithoutInvoiceInput = {
    where: IntakeAuditLogScalarWhereInput
    data: XOR<IntakeAuditLogUpdateManyMutationInput, IntakeAuditLogUncheckedUpdateManyWithoutInvoiceInput>
  }

  export type IntakeAuditLogScalarWhereInput = {
    AND?: IntakeAuditLogScalarWhereInput | IntakeAuditLogScalarWhereInput[]
    OR?: IntakeAuditLogScalarWhereInput[]
    NOT?: IntakeAuditLogScalarWhereInput | IntakeAuditLogScalarWhereInput[]
    id?: StringFilter<"IntakeAuditLog"> | string
    invoiceId?: StringNullableFilter<"IntakeAuditLog"> | string | null
    actor?: StringFilter<"IntakeAuditLog"> | string
    action?: StringFilter<"IntakeAuditLog"> | string
    field?: StringNullableFilter<"IntakeAuditLog"> | string | null
    oldValue?: StringNullableFilter<"IntakeAuditLog"> | string | null
    newValue?: StringNullableFilter<"IntakeAuditLog"> | string | null
    createdAt?: DateTimeFilter<"IntakeAuditLog"> | Date | string
  }

  export type IntakeInvoiceExportCreateWithoutBatchInput = {
    id?: string
    createdAt?: Date | string
    invoice: IntakeInvoiceCreateNestedOneWithoutExportsInput
  }

  export type IntakeInvoiceExportUncheckedCreateWithoutBatchInput = {
    id?: string
    invoiceId: string
    createdAt?: Date | string
  }

  export type IntakeInvoiceExportCreateOrConnectWithoutBatchInput = {
    where: IntakeInvoiceExportWhereUniqueInput
    create: XOR<IntakeInvoiceExportCreateWithoutBatchInput, IntakeInvoiceExportUncheckedCreateWithoutBatchInput>
  }

  export type IntakeInvoiceExportCreateManyBatchInputEnvelope = {
    data: IntakeInvoiceExportCreateManyBatchInput | IntakeInvoiceExportCreateManyBatchInput[]
  }

  export type IntakeInvoiceExportUpsertWithWhereUniqueWithoutBatchInput = {
    where: IntakeInvoiceExportWhereUniqueInput
    update: XOR<IntakeInvoiceExportUpdateWithoutBatchInput, IntakeInvoiceExportUncheckedUpdateWithoutBatchInput>
    create: XOR<IntakeInvoiceExportCreateWithoutBatchInput, IntakeInvoiceExportUncheckedCreateWithoutBatchInput>
  }

  export type IntakeInvoiceExportUpdateWithWhereUniqueWithoutBatchInput = {
    where: IntakeInvoiceExportWhereUniqueInput
    data: XOR<IntakeInvoiceExportUpdateWithoutBatchInput, IntakeInvoiceExportUncheckedUpdateWithoutBatchInput>
  }

  export type IntakeInvoiceExportUpdateManyWithWhereWithoutBatchInput = {
    where: IntakeInvoiceExportScalarWhereInput
    data: XOR<IntakeInvoiceExportUpdateManyMutationInput, IntakeInvoiceExportUncheckedUpdateManyWithoutBatchInput>
  }

  export type IntakeInvoiceCreateWithoutExportsInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    file: IntakeFileCreateNestedOneWithoutInvoicesInput
    auditLogs?: IntakeAuditLogCreateNestedManyWithoutInvoiceInput
  }

  export type IntakeInvoiceUncheckedCreateWithoutExportsInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    fileId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    auditLogs?: IntakeAuditLogUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type IntakeInvoiceCreateOrConnectWithoutExportsInput = {
    where: IntakeInvoiceWhereUniqueInput
    create: XOR<IntakeInvoiceCreateWithoutExportsInput, IntakeInvoiceUncheckedCreateWithoutExportsInput>
  }

  export type IntakeExportBatchCreateWithoutExportsInput = {
    id?: string
    createdAt?: Date | string
    rowCount: number
  }

  export type IntakeExportBatchUncheckedCreateWithoutExportsInput = {
    id?: string
    createdAt?: Date | string
    rowCount: number
  }

  export type IntakeExportBatchCreateOrConnectWithoutExportsInput = {
    where: IntakeExportBatchWhereUniqueInput
    create: XOR<IntakeExportBatchCreateWithoutExportsInput, IntakeExportBatchUncheckedCreateWithoutExportsInput>
  }

  export type IntakeInvoiceUpsertWithoutExportsInput = {
    update: XOR<IntakeInvoiceUpdateWithoutExportsInput, IntakeInvoiceUncheckedUpdateWithoutExportsInput>
    create: XOR<IntakeInvoiceCreateWithoutExportsInput, IntakeInvoiceUncheckedCreateWithoutExportsInput>
    where?: IntakeInvoiceWhereInput
  }

  export type IntakeInvoiceUpdateToOneWithWhereWithoutExportsInput = {
    where?: IntakeInvoiceWhereInput
    data: XOR<IntakeInvoiceUpdateWithoutExportsInput, IntakeInvoiceUncheckedUpdateWithoutExportsInput>
  }

  export type IntakeInvoiceUpdateWithoutExportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    file?: IntakeFileUpdateOneRequiredWithoutInvoicesNestedInput
    auditLogs?: IntakeAuditLogUpdateManyWithoutInvoiceNestedInput
  }

  export type IntakeInvoiceUncheckedUpdateWithoutExportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    fileId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auditLogs?: IntakeAuditLogUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type IntakeExportBatchUpsertWithoutExportsInput = {
    update: XOR<IntakeExportBatchUpdateWithoutExportsInput, IntakeExportBatchUncheckedUpdateWithoutExportsInput>
    create: XOR<IntakeExportBatchCreateWithoutExportsInput, IntakeExportBatchUncheckedCreateWithoutExportsInput>
    where?: IntakeExportBatchWhereInput
  }

  export type IntakeExportBatchUpdateToOneWithWhereWithoutExportsInput = {
    where?: IntakeExportBatchWhereInput
    data: XOR<IntakeExportBatchUpdateWithoutExportsInput, IntakeExportBatchUncheckedUpdateWithoutExportsInput>
  }

  export type IntakeExportBatchUpdateWithoutExportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rowCount?: IntFieldUpdateOperationsInput | number
  }

  export type IntakeExportBatchUncheckedUpdateWithoutExportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rowCount?: IntFieldUpdateOperationsInput | number
  }

  export type IntakeInvoiceCreateWithoutAuditLogsInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    file: IntakeFileCreateNestedOneWithoutInvoicesInput
    exports?: IntakeInvoiceExportCreateNestedManyWithoutInvoiceInput
  }

  export type IntakeInvoiceUncheckedCreateWithoutAuditLogsInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    fileId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    exports?: IntakeInvoiceExportUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type IntakeInvoiceCreateOrConnectWithoutAuditLogsInput = {
    where: IntakeInvoiceWhereUniqueInput
    create: XOR<IntakeInvoiceCreateWithoutAuditLogsInput, IntakeInvoiceUncheckedCreateWithoutAuditLogsInput>
  }

  export type IntakeInvoiceUpsertWithoutAuditLogsInput = {
    update: XOR<IntakeInvoiceUpdateWithoutAuditLogsInput, IntakeInvoiceUncheckedUpdateWithoutAuditLogsInput>
    create: XOR<IntakeInvoiceCreateWithoutAuditLogsInput, IntakeInvoiceUncheckedCreateWithoutAuditLogsInput>
    where?: IntakeInvoiceWhereInput
  }

  export type IntakeInvoiceUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: IntakeInvoiceWhereInput
    data: XOR<IntakeInvoiceUpdateWithoutAuditLogsInput, IntakeInvoiceUncheckedUpdateWithoutAuditLogsInput>
  }

  export type IntakeInvoiceUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    file?: IntakeFileUpdateOneRequiredWithoutInvoicesNestedInput
    exports?: IntakeInvoiceExportUpdateManyWithoutInvoiceNestedInput
  }

  export type IntakeInvoiceUncheckedUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    fileId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    exports?: IntakeInvoiceExportUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type IntakeInvoiceCreateManyFileInput = {
    id?: string
    status?: string
    supplierName?: string | null
    supplierAbn?: string | null
    invoiceNumber?: string | null
    invoiceDate?: Date | string | null
    dueDate?: Date | string | null
    currency?: string | null
    lineItems?: string
    subtotal?: number | null
    gstAmount?: number | null
    total?: number | null
    notes?: string | null
    fieldConfidence?: string
    flags?: string
    sessionId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IntakeInvoiceUpdateWithoutFileInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    exports?: IntakeInvoiceExportUpdateManyWithoutInvoiceNestedInput
    auditLogs?: IntakeAuditLogUpdateManyWithoutInvoiceNestedInput
  }

  export type IntakeInvoiceUncheckedUpdateWithoutFileInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    exports?: IntakeInvoiceExportUncheckedUpdateManyWithoutInvoiceNestedInput
    auditLogs?: IntakeAuditLogUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type IntakeInvoiceUncheckedUpdateManyWithoutFileInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    supplierName?: NullableStringFieldUpdateOperationsInput | string | null
    supplierAbn?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    invoiceDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currency?: NullableStringFieldUpdateOperationsInput | string | null
    lineItems?: StringFieldUpdateOperationsInput | string
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    gstAmount?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    fieldConfidence?: StringFieldUpdateOperationsInput | string
    flags?: StringFieldUpdateOperationsInput | string
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeInvoiceExportCreateManyInvoiceInput = {
    id?: string
    batchId: string
    createdAt?: Date | string
  }

  export type IntakeAuditLogCreateManyInvoiceInput = {
    id?: string
    actor: string
    action: string
    field?: string | null
    oldValue?: string | null
    newValue?: string | null
    createdAt?: Date | string
  }

  export type IntakeInvoiceExportUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: IntakeExportBatchUpdateOneRequiredWithoutExportsNestedInput
  }

  export type IntakeInvoiceExportUncheckedUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    batchId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeInvoiceExportUncheckedUpdateManyWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    batchId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeAuditLogUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    actor?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    field?: NullableStringFieldUpdateOperationsInput | string | null
    oldValue?: NullableStringFieldUpdateOperationsInput | string | null
    newValue?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeAuditLogUncheckedUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    actor?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    field?: NullableStringFieldUpdateOperationsInput | string | null
    oldValue?: NullableStringFieldUpdateOperationsInput | string | null
    newValue?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeAuditLogUncheckedUpdateManyWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    actor?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    field?: NullableStringFieldUpdateOperationsInput | string | null
    oldValue?: NullableStringFieldUpdateOperationsInput | string | null
    newValue?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeInvoiceExportCreateManyBatchInput = {
    id?: string
    invoiceId: string
    createdAt?: Date | string
  }

  export type IntakeInvoiceExportUpdateWithoutBatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice?: IntakeInvoiceUpdateOneRequiredWithoutExportsNestedInput
  }

  export type IntakeInvoiceExportUncheckedUpdateWithoutBatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntakeInvoiceExportUncheckedUpdateManyWithoutBatchInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoiceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}