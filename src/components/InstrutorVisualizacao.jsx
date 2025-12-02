import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import instrutorDAO from "../dao/instrutorDAO";
import { Button, Card, Descriptions, Empty, Space } from "antd";
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";

export default function InstrutorVisualizacao() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [instrutor, setInstrutor] = useState(null);

  useEffect(() => {
    const instrutores = instrutorDAO.listar();
    const encontrado = instrutores.find((i) => i.id === parseInt(id));
    setInstrutor(encontrado);
  }, [id]);

  const handleDelete = () => {
    if (window.confirm("Tem certeza que deseja excluir este instrutor?")) {
      instrutorDAO.excluir(parseInt(id));
      navigate("/listar");
    }
  };

  if (!instrutor) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <Empty description="Instrutor não encontrado" />
        <Button
          type="primary"
          onClick={() => navigate("/listar")}
          style={{ marginTop: "20px" }}
        >
          Voltar
        </Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <Space style={{ marginBottom: "20px" }}>
        <Button
          type="default"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/listar")}
        >
          Voltar
        </Button>
      </Space>

      <Card title={`Detalhes - ${instrutor.nome}`}>
        <Descriptions bordered column={1}>
          <Descriptions.Item label="Nome">{instrutor.nome}</Descriptions.Item>
          <Descriptions.Item label="Especialidade">
            {instrutor.especialidade}
          </Descriptions.Item>
          <Descriptions.Item label="E-mail">
            {instrutor.email}
          </Descriptions.Item>
          <Descriptions.Item label="CPF">{instrutor.cpf}</Descriptions.Item>
          <Descriptions.Item label="Telefone">
            {instrutor.telefone}
          </Descriptions.Item>
          <Descriptions.Item label="Endereço">
            {instrutor.endereco}
          </Descriptions.Item>
        </Descriptions>

        <Space style={{ marginTop: "30px" }}>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => navigate(`/cadastrar?id=${instrutor.id}`)}
          >
            Editar
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={handleDelete}
          >
            Excluir
          </Button>
        </Space>
      </Card>
    </div>
  );
}
