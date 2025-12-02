import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Table, Button, Space, Popconfirm, Empty } from "antd";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import instrutorDAO from "../dao/instrutorDAO";

export default function InstrutorList() {
  const navigate = useNavigate();
  const [instrutores, setInstrutores] = useState([]);

  useEffect(() => {
    carregarInstrutores();
  }, []);

  const carregarInstrutores = () => {
    setInstrutores(instrutorDAO.listar());
  };

  const handleExcluir = (id) => {
    instrutorDAO.excluir(id);
    carregarInstrutores();
  };

  const colunas = [
    {
      title: "Nome",
      dataIndex: "nome",
      key: "nome",
    },
    {
      title: "Especialidade",
      dataIndex: "especialidade",
      key: "especialidade",
    },
    {
      title: "E-mail",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "CPF",
      dataIndex: "cpf",
      key: "cpf",
    },
    {
      title: "Telefone",
      dataIndex: "telefone",
      key: "telefone",
    },
    {
      title: "Ações",
      key: "acoes",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/visualizar/${record.id}`)}
          >
            Ver
          </Button>
          <Button
            type="default"
            size="small"
            icon={<EditOutlined />}
            onClick={() => navigate(`/cadastrar?id=${record.id}`)}
          >
            Editar
          </Button>
          <Popconfirm
            title="Excluir instrutor"
            description="Tem certeza que deseja excluir?"
            onConfirm={() => handleExcluir(record.id)}
            okText="Sim"
            cancelText="Não"
          >
            <Button type="primary" danger size="small" icon={<DeleteOutlined />}>
              Excluir
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return instrutores.length === 0 ? (
    <Empty description="Nenhum instrutor cadastrado" />
  ) : (
    <Table
      rowKey="id"
      dataSource={instrutores}
      columns={colunas}
      pagination={{ pageSize: 10 }}
    />
  );
}
