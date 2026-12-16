/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface WaveFiltersDto {
  /** Требуемая частота */
  reqFreq: number;
}

export interface WaveResponseDto {
  /** Идентификатор волны */
  id: number;
  /** Название */
  name: string;
  /** Описание */
  desc: string | null;
  /** Нижняя граница */
  lowWave: number;
  /** Верхняя граница */
  highWave: number;
  /** Картинка */
  img: string;
  /** Видео */
  video: string;
  /** Количество лайков */
  likes: number;
  /** Лайк от текущего пользователя */
  liked: boolean | null;
  /** Текущий пользователь владелец */
  owner: boolean | null;
}

export interface CreateWaveDto {
  /** Название */
  name: string;
  /** Описание */
  desc: string;
  /** Нижняя граница */
  lowWave: number;
  /** Верхняя граница */
  highWave: number;
}

export interface RegisterUserDto {
  /** Имя пользователя */
  nickName: string;
  /** Пароль */
  password: string;
  /** Роль */
  role: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Waves API
 * @version 1.0.0
 * @contact
 *
 * Сессионная аутентификация. После login скопируйте sessionId из Set-Cookie и вставьте в Authorize → Cookie.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * No description
     *
     * @tags Waves
     * @name WavesControllerGetAllWaves
     * @summary Получить список волн
     * @request GET:/api/waves
     */
    wavesControllerGetAllWaves: (
      query?: {
        /** Получить следующую волну */
        reqFreq?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<{
          id: number,
          name: string,
          desc: string,
          lowWave: number,
          highWave: number,
          img: string,
          video: string,
          likes: number,
          liked: boolean | null,
          owner: boolean | null,
      }[], any>({
        path: `/api/waves`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Waves
     * @name WavesControllerCreateWave
     * @summary Добавить шаблон новой волны
     * @request POST:/api/waves
     * @secure
     */
    wavesControllerCreateWave: (
      data: CreateWaveDto,
      params: RequestParams = {},
    ) =>
      this.request<WaveResponseDto, void>({
        path: `/api/waves`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Waves
     * @name WavesControllerGetDraft
     * @summary Получить черновик пользователя
     * @request GET:/api/waves/draft
     * @secure
     */
    wavesControllerGetDraft: (params: RequestParams = {}) =>
      this.request<{
          id: number,
          name: string,
          desc: string,
          lowWave: number,
          highWave: number,
          img: string,
          video: string,
          likes: number,
          liked: boolean | null,
          owner: boolean | null,
      }, void>({
        path: `/api/waves/draft`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Waves
     * @name WavesControllerGetWaveById
     * @summary Получить конкретную карточку
     * @request GET:/api/waves/{id}
     */
    wavesControllerGetWaveById: (
      id: number,
      query?: {
        /** Получить следующую волну */
        next?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<{
          id: number;
          name: string;
          desc: string;
          lowWave: number;
          highWave: number;
          img: string;
          video: string;
          likes: number;
          liked: boolean;
          owner: boolean;}, any>({
        path: `/api/waves/${id}`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Waves
     * @name WavesControllerDeleteWave
     * @summary Удалить волну
     * @request DELETE:/api/waves/{id}
     * @secure
     */
    wavesControllerDeleteWave: (id: number, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/waves/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Waves
     * @name WavesControllerChangeLike
     * @summary Поставить или убрать лайк
     * @request POST:/api/waves/{id}/like
     */
    wavesControllerChangeLike: (
      id: number,
      data: {
        /**
         * true — поставить лайк, false — убрать
         * @example true
         */
        islike: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/waves/${id}/like`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Waves
     * @name WavesControllerPublishWave
     * @summary Опубликовать черновик
     * @request PUT:/api/waves/draft/publish
     * @secure
     */
    wavesControllerPublishWave: (
      data: {
        /** Описание */
        desc: string;
        /** Нижняя граница */
        lowWave: number;
        /** Верхняя граница */
        highWave: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/waves/draft/publish`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UsersControllerRegisterUser
     * @summary Регистрация
     * @request POST:/api/user/register
     */
    usersControllerRegisterUser: (
      data: {
        /** Имя пользователя */
        nickName: string;
        /** Пароль */
        password: string;
        /** Роль (не используется) */
        role: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/user/register`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UsersControllerLogin
     * @summary Вход
     * @request POST:/api/user/auth
     */
    usersControllerLogin: (
      data: {
        /** Имя пользователя */
        nickName: string;
        /** Пароль */
        password: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<{
          id: number;
          nickName: string;
          role: string | null;}, any>({
        path: `/api/user/auth`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UsersControllerLogout
     * @summary Выход
     * @request POST:/api/user/deauth
     * @secure
     */
    usersControllerLogout: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/user/deauth`,
        method: "POST",
        secure: true,
        ...params,
      }),
  };
}
