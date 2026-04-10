import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { IData, IResponse } from "../types/todo";

export const TodoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://37.27.29.18:8001" }),
  endpoints: (build) => ({
    getTodos: build.query<IResponse, null>({
      query: () => `/api/to-dos`,
    }),
    deleteTodos: build.mutation<any, number>({
      query: (id) => ({
        url: `/api/to-dos?id=${id}`,
        method: "DELETE",
      }),
    }),
    addTodos: build.mutation<any, FormData>({
      query: (data) => ({
        url: `/api/to-dos`,
        method: "POST",
        body: data,
      }),
    }),
    updateTodos: build.mutation<
      any,
      { name: string; description: string; id: number }>({
      query: (data) => ({
        url: `/api/to-dos`,
        method: "PUT",
        body: data,
      }),
    }),
    addImg: build.mutation<any, { todoId: number, formData: FormData }>({
      query: (data) => ({
        url: `/api/to-dos/${data.todoId}/images`,
        method: "POST",
        body: data.formData,
      }),
    }),
    deleteImg: build.mutation<any, number>({
      query: (id) => ({
        url: `/api/to-dos/images/${id}`,
        method: "DELETE",
      }),
    }),
    isCompleted: build.mutation<any, number>({
      query: (id) => ({
        url: `/completed?id=${id}`,
        method: "PUT",
      }),
    }),
  }),
});

export const {
  useGetTodosQuery,
  useDeleteTodosMutation,
  useAddTodosMutation,
  useUpdateTodosMutation,
  useAddImgMutation,
  useDeleteImgMutation,
  useIsCompletedMutation
} = TodoApi;
