"use client";

import {
  useAddImgMutation,
  useAddTodosMutation,
  useDeleteImgMutation,
  useDeleteTodosMutation,
  useGetTodosQuery,
  useIsCompletedMutation,
  useUpdateTodosMutation,
} from "@/src/api/todo";
import { IData, IImage } from "@/src/types/todo";
import { Modal, Table, Button, Checkbox, Tag } from "antd";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function HomePage() {
  const [imgId, setImgId] = useState<number | null>(null);
  const [idx, setIdx] = useState<number | null>(null);
  const { data, isFetching, isLoading, refetch } = useGetTodosQuery(null);
  const [deleteUser] = useDeleteTodosMutation();
  const [addTodo] = useAddTodosMutation();
  const [updateTodo] = useUpdateTodosMutation();
  const [addImg] = useAddImgMutation();
  const [deleteImg] = useDeleteImgMutation();
  const [isCompleted] = useIsCompletedMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = (e) => {
    if (e) {
      setIdx(e.id);
      reset({
        Name: e.name,
        Description: e.description,
      });
    } else {
      setIdx(null);
      reset({
        Name: "",
        Description: "",
      });
    }
    setIsModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const [isModalOpenImg, setIsModalOpenImg] = useState(false);
  const showModalImg = (id: number) => {
    setImgId(id);
    setIsModalOpenImg(true);
  };
  const handleCancelImg = () => {
    setIsModalOpenImg(false);
  };
  const onSubmitImg = async (data: any) => {
    if (!imgId) return;
    const formData = new FormData();
    for (let i = 0; i < data.images.length; i++) {
      formData.append("Images", data.images[i]);
    }
    try {
      await addImg({ todoId: imgId, formData }).unwrap();
      refetch();
      reset();
      handleCancelImg();
    } catch (error) {
      console.error(error);
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: any) => {
    if (idx) {
      try {
        await updateTodo({
          name: data.Name,
          description: data.Description,
          id: idx,
        }).unwrap();
        refetch();
        reset();
        handleCancel();
      } catch (error) {
        console.error(error);
      }
    } else {
      const formData = new FormData();
      formData.append("Name", data.Name);
      formData.append("Description", data.Description);
      for (let i = 0; i < data.images.length; i++) {
        formData.append("Images", data.images[i]);
      }
      try {
        await addTodo(formData).unwrap();
        refetch();
        reset();
        handleCancel();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (_, record: IData) => (
        <span className="font-semibold text-slate-800">{record.name}</span>
      ),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (_, record: IData) => (
        <span className="text-slate-600">{record.description}</span>
      ),
    },
    {
      title: "Status",
      dataIndex: "isCompleted",
      key: "isCompleted",
      render: (_, record: IData) =>
        record.isCompleted ? (
          <Tag color="green">Completed</Tag>
        ) : (
          <Tag color="red">Not completed</Tag>
        ),
    },
    {
      title: "Images",
      dataIndex: "images",
      key: "images",
      render: (_, record: IData) => (
        <div className="flex flex-wrap gap-3">
          {record.images.map((img: IImage) => (
            <div
              key={img.id}
              className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm"
            >
              <img
                className="h-[70px] w-[70px] rounded-lg object-cover"
                src={`http://37.27.29.18:8001/images/${img.imageName}`}
                alt=""
              />
              <Button
                danger
                size="small"
                onClick={async () => {
                  try {
                    await deleteImg(img.id).unwrap();
                    refetch();
                  } catch (error) {
                    console.error(error);
                  }
                }}
              >
                delete
              </Button>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Complete",
      dataIndex: "complete",
      key: "complete",
      render: (_, record: IData) => (
        <Checkbox
          checked={record.isCompleted}
          onChange={async () => {
            try {
              await isCompleted(record.id).unwrap();
              refetch();
            } catch (error) {
              console.error(error);
            }
          }}
        />
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record: IData) => (
        <div className="flex flex-wrap gap-2">
          <Button
            danger
            onClick={async () => {
              try {
                await deleteUser(record.id).unwrap();
                refetch();
              } catch (error) {
                console.error(error);
              }
            }}
          >
            delete
          </Button>
          <Button onClick={() => showModal(record)}>edit</Button>
          <Button type="primary" onClick={() => showModalImg(record.id)}>
            add image
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl rounded-3xl bg-white p-4 shadow-xl md:p-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-800 md:text-3xl">Todo Table</h1>
          <Button type="primary" size="large" onClick={() => showModal(null)}>
            add todo
          </Button>
        </div>

        <Table
          loading={isLoading || isFetching}
          columns={columns}
          dataSource={data?.data || []}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          scroll={{ x: 1000 }}
          className="overflow-hidden rounded-2xl"
        />
      </div>

      <Modal
        title={idx ? "Edit Todo" : "Add Todo"}
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <input
            type="text"
            {...register("Name")}
            className="h-[44px] rounded-xl border border-slate-300 px-4 outline-none"
            placeholder="Name"
          />
          <input
            type="text"
            {...register("Description")}
            className="h-[44px] rounded-xl border border-slate-300 px-4 outline-none"
            placeholder="Description"
          />
          <input
            type="file"
            {...register("images")}
            className="rounded-xl border border-slate-300 p-2 outline-none"
          />
          <Button htmlType="submit" type="primary" size="large" block>
            add todo
          </Button>
        </form>
      </Modal>

      <Modal
        title="Add Image"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpenImg}
        onCancel={handleCancelImg}
        footer={null}
      >
        <form onSubmit={handleSubmit(onSubmitImg)} className="flex flex-col gap-4">
          <input
            type="file"
            {...register("images")}
            className="rounded-xl border border-slate-300 p-2 outline-none"
          />
          <Button htmlType="submit" type="primary" size="large" block>
            add todo
          </Button>
        </form>
      </Modal>
    </div>
  );
}