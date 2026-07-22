import {
  DefaultError,
  QueryKey,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "axios";
import {
  GenerateQueryServerRequestResolver,
  GenerateQueryServerRequests,
  GenerateQueryServerReturnValue,
  QueryServerQueriesKey,
  QueryServerRequestKey,
  GenerateQueryServerOptions,
  GenerateQueryServerResolverQueryMethods,
} from "./types";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import { formatAxiosResponse, resolveAxiosStatus } from "./utils";
import { shouldForwardField } from "@/UI/utils/mergeProps";

const requestCache = new Map<string, GenerateQueryServerRequests<any, any>>();
const serverCache = new Map<
  string,
  GenerateQueryServerReturnValue<any, any, any, any>
>();

export const queryServerRequestKey: QueryServerRequestKey[] = [
  "get",
  "post",
  "put",
  "patch",
  "delete",
];

export const queryServerQueriesKey: QueryServerQueriesKey[] = [
  "useQueryData",
  "usePostQueryData",
  "usePutQueryData",
  "usePatchQueryData",
  "useDeleteQueryData",
];

/**
 * Generates axios requests.
 *
 * @param url - Api url.
 * @returns Get - Post - Put - Patch - Delete requests.
 */
export const generateAxiosRequests = <TData, TConfig>(
  url: string,
  idResolver: GenerateQueryServerOptions["idResolver"] = "_id",
): GenerateQueryServerRequests<TData, TConfig> => {
  type ReturnValue = GenerateQueryServerRequests<TData, TConfig>;
  type Resolver = GenerateQueryServerRequestResolver<any, any, any>;

  const cacheKey = `request: ${url}`;

  if (requestCache.has(cacheKey))
    return requestCache.get(cacheKey) as GenerateQueryServerRequests<
      TData,
      TConfig
    >;

  const get: ReturnValue["get"] = async (
    config,
    resolver = ((res) => res.data) as Resolver,
  ) => {
    try {
      const res = await axios.get(url, config);
      const resolved = resolver(formatAxiosResponse(res));
      return resolved;
    } catch (err: any) {
      const error = formatAxiosResponse(err);
      console.log(error);
      return error as any;
    }
  };

  const post: ReturnValue["post"] = async (
    data,
    config,
    resolver = ((res) => res) as Resolver,
  ) => {
    try {
      const res = await axios.post(
        url,
        {
          ...data,
          [idResolver]: undefined,
        },
        config,
      );
      const resolved = resolver(formatAxiosResponse(res));

      return resolved;
    } catch (err: any) {
      const error = formatAxiosResponse(err);
      console.log(error);
      return error as any;
    }
  };

  function updateData<TType extends "put" | "patch">(
    type: TType,
  ): ReturnValue[TType] {
    return async (data, config, resolver = ((res) => res) as Resolver) => {
      try {
        const res = await axios[type](
          `${url}/${(data as any)?.[idResolver]}`,
          data,
          config,
        );
        const resolved = resolver(formatAxiosResponse(res));
        return resolved;
      } catch (err: any) {
        const error = formatAxiosResponse(err);
        console.log(error);
        return error as any;
      }
    };
  }

  const deleteData: ReturnValue["delete"] = async (
    id,
    config,
    resolver = ((res) => res) as Resolver,
  ) => {
    try {
      const res = await axios.delete(`${url}/${id}`, config);
      const resolved = resolver(formatAxiosResponse(res));

      return resolved;
    } catch (err: any) {
      const error = formatAxiosResponse(err);
      console.log(error);
      return error as any;
    }
  };

  const requests = {
    get,
    post,
    put: updateData("put"),
    patch: updateData("patch"),
    delete: deleteData,
  };

  requestCache.set(cacheKey, requests);

  return requests;
};

/**
 * Generates a simple query server that includes axios requests and react queries.
 *
 * @param options - The options to create the server by url and queryKey.
 * @returns A server function to create the queries.
 *
 * @example
 * ```ts
 * const createLoginServer = generateQueryServer<LoginFormData>({
 *    url: "/api/login",
 *    queryKey: ["loginServer"]
 * });
 *
 * const loginApi = createLoginServer();
 *
 * // OR override the query options;
 *
 * // normal override
 * const loginApi = createLoginServer({
 *    usePostQueryData: () => ({
 *        onSuccess: () => alert("Data saved successfully");
 *    }),
 * });
 *
 * // request override
 * const loginApi = createLoginServer({
 *    usePostQueryData: (requests) => {
 *      return {
 *        mutationFn: async (vars: LoginFormVars) => requests.post(vars.data)
 *        onSuccess: () => alert("Data saved successfully");
 *      }
 *    },
 *    // useDeleteQueryData...,
 * });
 * ```
 */
function generateQueryServer<
  TQueryKey extends QueryKey,
  TDefaultData = unknown,
  TDefaultVariables = { data: TDefaultData },
  TDefaultError = DefaultError,
>(
  options: GenerateQueryServerOptions<TQueryKey>,
): GenerateQueryServerReturnValue<
  TQueryKey,
  TDefaultData,
  TDefaultVariables,
  TDefaultError
> {
  const { url, queryKey, idResolver = "_id" } = options;

  const cacheKey = `server: ${url}__${queryKey.join("|")}__${idResolver}`;
  if (serverCache.has(cacheKey))
    return serverCache.get(cacheKey) as GenerateQueryServerReturnValue<
      TQueryKey,
      TDefaultData,
      TDefaultVariables,
      TDefaultError
    >;

  const queryServerFn = <
    TResolvers extends GenerateQueryServerResolverQueryMethods,
  >(
    queryMethodsResolver: TResolvers,
  ) => {
    const requests = generateAxiosRequests(url);

    /**
     * Queries
     */

    function useQueryData(options: object) {
      const opts = resolveMaybeFn(queryMethodsResolver?.useQueryData, requests);

      return useQuery({
        queryKey,
        queryFn: () => requests.get(),
        initialData: [],
        ...opts,
        ...options,
      });
    }

    const createQueryFun = (
      key: QueryServerQueriesKey,
      requestKey: Exclude<QueryServerRequestKey, "get">,
    ) => {
      return (opts: any) => {
        const requestOpts = resolveMaybeFn(
          queryMethodsResolver?.[key] as any,
          requests,
        ) as any;
        const queryClient = useQueryClient();

        return useMutation({
          mutationKey: queryKey,
          mutationFn: async (vars: any) => {
            if (
              requestKey === "post" ||
              requestKey === "put" ||
              requestKey === "patch"
            ) {
              return requests[requestKey](vars?.data);
            } else if (requestKey === "delete") {
              return requests[requestKey](vars?.id);
            }

            return undefined;
          },
          ...requestOpts,
          ...opts,
          onSettled: (res: any, error, vars: any, context) => {
            const errorConstructor = Object.getPrototypeOf(
              error ?? {},
            )?.constructor;
            const isSuccess = resolveAxiosStatus(res?.status);
            const settledParams = [res, error, vars, isSuccess, context] as any;

            if (errorConstructor === TypeError || errorConstructor === Error) {
              console.error(error);
            }

            if (isSuccess) {
              queryClient.setQueryData(queryKey, (lookup: any) => {
                if (!Array.isArray(lookup)) {
                  return lookup;
                }

                switch (requestKey) {
                  case "post":
                    return [
                      ...lookup,
                      { ...vars.data, [idResolver]: res.data?.[idResolver] },
                    ];

                  case "put":
                    return lookup.map((elm: any) => {
                      if (elm?.[idResolver] === vars.data?.[idResolver])
                        return vars.data;
                      return elm;
                    });

                  case "patch":
                    return lookup.map((elm: any) => {
                      if (elm?.[idResolver] === vars.data?.[idResolver]) {
                        return { ...elm, ...vars.data };
                      }
                      return elm;
                    });

                  case "delete":
                    return lookup.filter(
                      (elm: any) => elm?.[idResolver] !== vars?.id,
                    );

                  default:
                    return lookup;
                }
              });

              requestOpts?.onSettledSuccess?.(...settledParams);
              opts?.onSettledSuccess?.(...settledParams);
            } else {
              requestOpts?.onSettledError?.(...settledParams);
              opts?.onSettledError?.(...settledParams);
            }

            requestOpts?.onSettled?.(res, error, vars, context);
            opts?.onSettled?.(res, error, vars, context);
          },
        });
      };
    };

    const server = {
      ...options,
      requests,
      useQueryData,
      usePostQueryData: createQueryFun("usePostQueryData", "post"),
      usePutQueryData: createQueryFun("usePutQueryData", "put"),
      usePatchQueryData: createQueryFun("usePatchQueryData", "patch"),
      useDeleteQueryData: createQueryFun("useDeleteQueryData", "delete"),
    };

    return server;
  };

  serverCache.set(
    cacheKey,
    queryServerFn as GenerateQueryServerReturnValue<TQueryKey, any, any, any>,
  );

  return queryServerFn as GenerateQueryServerReturnValue<
    TQueryKey,
    TDefaultData,
    TDefaultVariables,
    TDefaultError
  >;
}

export default generateQueryServer;
