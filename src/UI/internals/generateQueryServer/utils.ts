"use strict";

import { AxiosResponse } from "axios";
import { GenerateQueryServerResponse } from "./types";

/**
 * Resolves the status between 0 to 299 and for error to 404
 *
 * @param status - number
 * @returns boolean
 */
export function resolveAxiosStatus(status: number = 404): boolean {
  if (status !== null && (status < 200 || status > 599)) {
    throw new RangeError(
      '["status"] must be in the range of 200 to 599, inclusive.',
    );
  }

  return status > 0 && status <= 299;
}

/**
 * Formats the axios responses if success or error
 *
 * @param res - Axios Response
 * @returns Formatted Response with title, message and data.
 */
export function formatAxiosResponse<TData, TConfig>(
  res: AxiosResponse<TData, TConfig>,
): GenerateQueryServerResponse<TData, TConfig> {
  const isSuccess = resolveAxiosStatus(res.status);
  const isArray = Array.isArray(res?.data);
  const resolver = (key: string, initial?: any) =>
    isArray
      ? res.data
      : ((res.data as any)?.[key] ?? (res as any)?.[key] ?? initial);

  if (isSuccess) {
    return {
      ...res,
      data: resolver("data", isArray ? [] : {}),
      ...(!isArray && {
        title: resolver("title", "Success"),
        message: resolver("message", "Request is Success."),
      }),
    } as GenerateQueryServerResponse<TData, TConfig>;
  }

  return {
    ...res,
    data: resolver("data", isArray ? [] : {}),
    ...(!isArray && {
      title: resolver("title", "Failed"),
      message: resolver("message", "Request is Failed."),
    }),
    ...(res as any)?.response?.data,
  } as GenerateQueryServerResponse<TData, TConfig>;
}
