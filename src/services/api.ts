import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
	reducerPath: "api",
	baseQuery: fetchBaseQuery({
		baseUrl: import.meta.env.VITE_API_URL,
	}),
	endpoints: (builder) => ({
		getUsers: builder.query<Array<any>, void>({
			query: () => `/users`,
		}),
		getUser: builder.query<any, string>({
			query: (id) => `/users/${id}`,
		}),
		createUser: builder.mutation<any, Partial<any>>({
			query: (user) => ({
				url: `/users`,
				method: "POST",
				body: user,
			}),
		}),
		updateUser: builder.mutation<any, { id: string; user: Partial<any> }>({
			query: ({ id, user}) => ({
				url: `/users/${id}`,
				method: "PATCH",
				body: user,
			}),
		}),
		deleteUser: builder.mutation<any, string>({
			query: (id) => ({
				url: `/users/${id}`,
				method: "DELETE",
			}),
		}),
		// create [POST]
		// delete [DELETE]
	}),
});

export const { useGetUsersQuery, useGetUserQuery, useCreateUserMutation, useDeleteUserMutation, useUpdateUserMutation } = api;
