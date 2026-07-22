import {
  DefaultError,
  QueryKey,
  UseMutationOptions,
  UseMutationResult,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
} from "@tanstack/react-query";
import { AxiosRequestConfig, AxiosResponse } from "axios";

export type QueryServerRequestKey = "get" | "post" | "put" | "patch" | "delete";
export type QueryServerQueriesKey =
  | "useQueryData"
  | `use${Capitalize<Exclude<QueryServerRequestKey, "get">>}QueryData`;

export interface ExtraUseMutationOptions<
  TData = unknown,
  TError = unknown,
  TVariables = void,
  TContext = unknown,
> {
  /**
   * Function calls in onSettled when status is success, between (299). by default onSettled has been used in `useMutation` { onSuccess }.
   */
  onSettledSuccess?: (
    data: TData,
    error: TError | null,
    variables: TVariables,
    isSuccess: boolean,
    context: TContext | undefined,
  ) => void;
  /**
   * Function calls in onSettled when status is error, between (299). by default onSettled has been used in `useMutation` { onSuccess }.
   */
  onSettledError?: (
    data: TData,
    error: TError | null,
    variables: TVariables,
    isSuccess: boolean,
    context: TContext | undefined,
  ) => void;
}

export interface GenerateQueryServerResponse<TData = unknown, TConfig = any>
  extends AxiosResponse<TData, TConfig> {
  title: string;
  message: string;
}

// --------------------------------------------------------

export type GenerateQueryServerRequestResolver<
  TData = unknown,
  TConfig = any,
  TResult = GenerateQueryServerResponse<TData, TConfig>,
> = (response: GenerateQueryServerResponse<TData, TConfig>) => TResult;

export type GenerateQueryServerRequests<
  TDefaultData = unknown,
  TConfig = any,
> = Record<
  Extract<QueryServerRequestKey, "get">,
  <TData = TDefaultData, TResult = GenerateQueryServerResponse<TData, TConfig>>(
    config?: AxiosRequestConfig<TData>,
    resolver?: GenerateQueryServerRequestResolver<TData, TConfig, TResult>,
  ) => Promise<TResult>
> &
  Record<
    Extract<QueryServerRequestKey, "post" | "put" | "patch">,
    <
      TData = TDefaultData,
      TResult = GenerateQueryServerResponse<TData, TConfig>,
    >(
      data: TData,
      config?: AxiosRequestConfig<TData>,
      resolver?: GenerateQueryServerRequestResolver<TData, TConfig, TResult>,
    ) => Promise<TResult>
  > &
  Record<
    Extract<QueryServerRequestKey, "delete">,
    <
      TData = TDefaultData,
      TResult = GenerateQueryServerResponse<TData, TConfig>,
    >(
      id: string,
      config?: AxiosRequestConfig<TData>,
      resolver?: GenerateQueryServerRequestResolver<TData, TConfig, TResult>,
    ) => Promise<TResult>
  >;

export type QueryResolverReturnValue<
  TDefaultData = unknown,
  TDefaultError = DefaultError,
  TQueryKey extends QueryKey = QueryKey,
> = Partial<
  DefinedInitialDataOptions<
    TDefaultData,
    TDefaultError,
    TDefaultData,
    TQueryKey
  >
>;
/**
 * QueryResolver for queryMethodsResolver
 */
export type QueryResolver<
  TDefaultData = unknown,
  TDefaultError = DefaultError,
  TDefaultConfig = any,
  TQueryKey extends QueryKey = QueryKey,
> = (
  requests: GenerateQueryServerRequests<TDefaultData, TDefaultConfig>,
) => QueryResolverReturnValue<TDefaultData, TDefaultError, TQueryKey>;

export type MutationResolverReturnValue<
  TDefaultData = unknown,
  TDefaultVariables = void,
  TDefaultError = DefaultError,
  TDefaultConfig = any,
  TDefaultContext = unknown,
> = Partial<
  UseMutationOptions<
    TDefaultData,
    TDefaultError,
    TDefaultVariables,
    TDefaultContext
  >
> &
  ExtraUseMutationOptions<
    TDefaultData,
    TDefaultError,
    TDefaultVariables,
    TDefaultConfig
  >;

/**
 * MutationResolver for queryMethodsResolver
 */
export type MutationResolver<
  TDefaultData = unknown,
  TDefaultVariables = void,
  TDefaultError = DefaultError,
  TDefaultConfig = any,
  TDefaultContext = unknown,
> = (
  requests: GenerateQueryServerRequests<TDefaultData, TDefaultConfig>,
) => MutationResolverReturnValue<
  TDefaultData,
  TDefaultVariables,
  TDefaultError,
  TDefaultConfig,
  TDefaultContext
>;

/**
 * Query Infer Extractors
 */
type ExtractQueryData<TOverrides, TDefault = unknown> =
  TOverrides extends QueryResolver<infer D> ? D : TDefault;
type ExtractQueryError<TOverrides, TDefault = unknown> =
  TOverrides extends QueryResolver<any, infer E> ? E : TDefault;
type ExtractQueryKey<TOverrides, TDefault = unknown> =
  TOverrides extends QueryResolver<any, any, any, infer K> ? K : TDefault;
/**
 * Mutation Infer Extractors
 */
type ExtractMutationData<TOverrides, TDefault = unknown> =
  TOverrides extends MutationResolver<infer D> ? D : TDefault;
type ExtractMutationVariables<TOverrides, TDefault = void> =
  TOverrides extends MutationResolver<any, infer V> ? V : TDefault;
type ExtractMutationError<TOverrides, TDefault = unknown> =
  TOverrides extends MutationResolver<any, any, infer E> ? E : TDefault;
type ExtractMutationContext<TOverrides, TDefault = unknown> =
  TOverrides extends MutationResolver<any, any, any, any, infer C>
    ? C
    : TDefault;

export interface GenerateQueryServerOptions<
  TQueryKey extends QueryKey = QueryKey,
> {
  /**
   * Axios Request Url.
   */
  url: string;
  /**
   * The queryKey for all queries and mutations.
   */
  queryKey: TQueryKey;
  /**
   * The id Resolver use to access the mutation data id for put | patch or delete id.
   *
   * For mongoDb: "_id"
   *
   * For Other Dbs: "id"
   * @default "_id"
   */
  idResolver?: "id" | "_id";
}

/**
 * generateQueryServer return function params methods.
 */
export type GenerateQueryServerResolverQueryMethods = Partial<
  Record<
    Extract<QueryServerQueriesKey, "useQueryData">,
    QueryResolver<any, any>
  > &
    Record<
      Exclude<QueryServerQueriesKey, "useQueryData">,
      MutationResolver<any, any, any>
    >
>;

/**
 * The generateQueryServer return function return methods.
 */
export type GenerateQueryServerReturnQueryMethods<
  TQueryKey extends QueryKey = QueryKey,
  TDefaultData = unknown,
  TDefaultVariables = { data: TDefaultData },
  TDefaultError = DefaultError,
  TResolvers extends GenerateQueryServerResolverQueryMethods = {},
> = {
  [K in QueryServerQueriesKey]: K extends "useQueryData"
    ? (
        options?: DefinedInitialDataOptions<
          ExtractQueryData<TResolvers[K], TDefaultData[]>,
          ExtractQueryError<TResolvers[K], TDefaultError>,
          ExtractQueryData<TResolvers[K], TDefaultData[]>,
          ExtractQueryKey<TResolvers[K], TQueryKey>
        >,
      ) => DefinedUseQueryResult<
        ExtractQueryData<TResolvers[K], TDefaultData[]>,
        ExtractQueryError<TResolvers[K], TDefaultError>
      >
    : <TContext>(
        options?: UseMutationOptions<
          ExtractMutationData<TResolvers[K], TDefaultData>,
          ExtractMutationError<TResolvers[K], TDefaultError>,
          ExtractMutationVariables<TResolvers[K], TDefaultVariables>,
          ExtractMutationContext<TResolvers[K], TContext>
        >,
      ) => UseMutationResult<
        ExtractMutationData<TResolvers[K], TDefaultData>,
        ExtractMutationError<TResolvers[K], TDefaultError>,
        ExtractMutationVariables<TResolvers[K], TDefaultVariables>,
        ExtractMutationContext<TResolvers[K]>
      >;
};

export type GenerateQueryServerReturnValue<
  TQueryKey extends QueryKey = QueryKey,
  TDefaultData = unknown,
  TDefaultVariables = { data: TDefaultData },
  TDefaultError = DefaultError,
> = <TResolvers extends GenerateQueryServerResolverQueryMethods, TConfig = any>(
  queryMethodsResolver: TResolvers,
) => GenerateQueryServerReturnQueryMethods<
  TQueryKey,
  TDefaultData,
  TDefaultVariables,
  TDefaultError,
  TResolvers
> &
  GenerateQueryServerOptions<TQueryKey> & {
    requests: GenerateQueryServerRequests<TDefaultData, TConfig>;
  };
