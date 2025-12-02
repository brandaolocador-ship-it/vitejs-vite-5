import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import instrutorDAO from "../dao/instrutorDAO";
import { Form, Input, Button, Card, Space } from "antd";
import { SaveOutlined, ClearOutlined } from "@ant-design/icons";

export default function InstrutorForm() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [instrutorEditando, setInstrutorEditando] = useState(null);

  const idParam = searchParams.get("id");

  useEffect(() => {
    if (idParam) {
      const instrutores = instrutorDAO.listar();
      const encontrado = instrutores.find((i) => i.id === parseInt(idParam));
      if (encontrado) {
        setInstrutorEditando(encontrado);
        form.setFieldsValue(encontrado);
      }
    } else {
      setInstrutorEditando(null);
      form.resetFields();
    }
  }, [idParam, form]);

  const onFinish = (values) => {
    setLoading(true);
    setTimeout(() => {
      if (instrutorEditando) {
        instrutorDAO.atualizar(instrutorEditando.id, values);
      } else {
        instrutorDAO.salvar(values);
      }
      form.resetFields();
      setInstrutorEditando(null);
      navigate("/listar");
      setLoading(false);
    }, 300);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <Card title={instrutorEditando ? "Editar Instrutor" : "Cadastrar Instrutor"}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
        >
          <Form.Item
            label="Nome"
            name="nome"
            rules={[{ required: true, message: "Por favor, insira o nome" }]}
          >
            <Input placeholder="Nome completo" />
          </Form.Item>

          <Form.Item
            label="Especialidade"
            name="especialidade"
            rules={[{ required: true, message: "Por favor, insira a especialidade" }]}
          >
            <Input placeholder="Especialidade" />
          </Form.Item>

          <Form.Item
            label="E-mail"
            name="email"
            rules={[
              { required: true, message: "Por favor, insira o e-mail" },
              { type: "email", message: "E-mail inválido" },
            ]}
          >
            <Input type="email" placeholder="seu@email.com" />
          </Form.Item>

          <Form.Item
            label="CPF"
            name="cpf"
            rules={[{ required: true, message: "Por favor, insira o CPF" }]}
          >
            <Input placeholder="000.000.000-00" />
          </Form.Item>

          <Form.Item
            label="Telefone"
            name="telefone"
            rules={[{ required: true, message: "Por favor, insira o telefone" }]}
          >
            <Input placeholder="(XX) XXXXX-XXXX" />
          </Form.Item>

          <Form.Item
            label="Endereço"
            name="endereco"
            rules={[{ required: true, message: "Por favor, insira o endereço" }]}
          >
            <Input placeholder="Rua, número, complemento" />
          </Form.Item>

          <Space>
            <Button
              type="primary"
              htmlType="submit"
              icon={<SaveOutlined />}
              loading={loading}
            >
              Salvar
            </Button>
            <Button
              icon={<ClearOutlined />}
              onClick={() => {
                form.resetFields();
                setInstrutorEditando(null);
                navigate("/cadastrar");
              }}
            >
              Limpar
            </Button>
          </Space>
        </Form>
      </Card>
    </div>
  );
}
