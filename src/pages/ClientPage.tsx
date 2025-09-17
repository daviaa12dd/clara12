import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import HeaderNavigation from '@/components/HeaderNavigation';
import { useState } from 'react';
import { Users, Search, Plus, Mail, Phone, Calendar, DollarSign, MessageCircle, Clock, User, Activity, Database, FileText, CheckCircle, XCircle, AlertCircle, Video } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const ClientPage = () => {
  const [selectedClient, setSelectedClient] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Dados mock para clientes baseado no documento JSON
  const clients = [
    {
      idx: 0,
      id: '1',
      telefone: '553172380072@s.whatsapp.net',
      nome_completo: 'Ellen Viana',
      email_principal: 'daviemericko03@gmail.com',
      status_atendimento: 'pause',
      setor_atual: null,
      ativo: true,
      tipo_reuniao_atual: 'online',
      primeiro_contato: '2025-09-11 23:48:58.869+00',
      ultimo_contato: '2025-09-13 12:01:01.959+00',
      total_registros: 19,
      registros_dados_cliente: 2,
      total_mensagens_chat: 14,
      total_transcricoes: 3,
      fontes_dados: 3,
      tem_dados_cliente: true,
      tem_historico_chat: true,
      tem_transcricoes: true,
      ultima_atividade: '2025-09-13 12:01:01.959+00',
      id_reuniao_atual: 'sgl265apj20o0e75u6u6ff8do0',
      ultima_transcricao: '2025-09-13 12:01:01.959+00',
      mensagens_cliente: 'Marque uma reunião para Ellen Viana e meu email é daviemericko03@gmail.com marque um reunião para dia 12/09/2025 as 12 00 reunião online',
      // Campos para compatibilidade com a UI existente
      name: 'Ellen Viana',
      email: 'daviemericko03@gmail.com',
      phone: '+55 31 7238-0072',
      status: 'active',
      lastContact: '2025-09-13',
      totalRevenue: 12500,
      conversationsCount: 14,
      plan: 'Premium'
    },
    {
      idx: 1,
      id: '2',
      telefone: '554899887766@s.whatsapp.net',
      nome_completo: 'Carlos Mendes',
      email_principal: 'carlos.mendes@empresa.com',
      status_atendimento: 'active',
      setor_atual: 'vendas',
      ativo: true,
      tipo_reuniao_atual: 'presencial',
      primeiro_contato: '2025-09-10 14:30:22.123+00',
      ultimo_contato: '2025-09-14 16:45:33.456+00',
      total_registros: 25,
      registros_dados_cliente: 5,
      total_mensagens_chat: 18,
      total_transcricoes: 7,
      fontes_dados: 4,
      tem_dados_cliente: true,
      tem_historico_chat: true,
      tem_transcricoes: true,
      ultima_atividade: '2025-09-14 16:45:33.456+00',
      id_reuniao_atual: 'abc123def456ghi789jkl012',
      ultima_transcricao: '2025-09-14 16:45:33.456+00',
      mensagens_cliente: 'Preciso agendar uma reunião presencial para discutir a proposta comercial. Estou disponível nas terças e quintas pela manhã.',
      // Campos para compatibilidade
      name: 'Carlos Mendes',
      email: 'carlos.mendes@empresa.com',
      phone: '+55 48 9988-7766',
      status: 'active',
      lastContact: '2025-09-14',
      totalRevenue: 8900,
      conversationsCount: 18,
      plan: 'Standard'
    },
    {
      idx: 2,
      id: '3',
      telefone: '551133445566@s.whatsapp.net',
      nome_completo: 'Ana Costa Silva',
      email_principal: 'ana.costa@clinica.com',
      status_atendimento: 'waiting',
      setor_atual: 'atendimento',
      ativo: false,
      tipo_reuniao_atual: null,
      primeiro_contato: '2025-09-05 09:15:44.789+00',
      ultimo_contato: '2025-09-12 11:30:15.234+00',
      total_registros: 12,
      registros_dados_cliente: 3,
      total_mensagens_chat: 8,
      total_transcricoes: 2,
      fontes_dados: 2,
      tem_dados_cliente: true,
      tem_historico_chat: true,
      tem_transcricoes: false,
      ultima_atividade: '2025-09-12 11:30:15.234+00',
      id_reuniao_atual: null,
      ultima_transcricao: null,
      mensagens_cliente: 'Gostaria de mais informações sobre os serviços oferecidos. Pode entrar em contato por email para agendarmos uma conversa?',
      // Campos para compatibilidade
      name: 'Ana Costa Silva',
      email: 'ana.costa@clinica.com',
      phone: '+55 11 3344-5566',
      status: 'inactive',
      lastContact: '2025-09-12',
      totalRevenue: 15200,
      conversationsCount: 8,
      plan: 'Enterprise'
    }
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const getStatusBadge = (status: string) => {
    if (status === 'active') {
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Ativo</Badge>;
    }
    return <Badge variant="secondary">Inativo</Badge>;
  };

  const getAttendanceStatusBadge = (status: string) => {
    const statusMap = {
      'active': { label: 'Ativo', className: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' },
      'pause': { label: 'Pausado', className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' },
      'waiting': { label: 'Aguardando', className: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' },
      'inactive': { label: 'Inativo', className: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300' }
    };
    
    const config = statusMap[status] || statusMap['inactive'];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleString('pt-BR');
    } catch {
      return dateString;
    }
  };

  const openClientDetails = (client: any) => {
    setSelectedClient(client);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedClient(null);
  };

  return (
    <div className="min-h-screen bg-luxury relative overflow-hidden">
      <HeaderNavigation />
      
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background/98 to-muted/3" />
      <div className="fixed top-0 left-1/3 w-96 h-96 bg-primary/4 rounded-full blur-3xl animate-float" />
      <div className="fixed bottom-0 right-1/3 w-80 h-80 bg-secondary/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

      <main className="relative z-10 container-luxury py-8 space-y-8 animate-fade-in" style={{ paddingTop: '6rem' }}>
        
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-foreground tracking-tight gradient-text">
              Gerenciamento de Clientes
            </h1>
            <p className="text-xl text-muted-foreground/80">
              Visualize e gerencie seus clientes de forma eficiente
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Search className="w-4 h-4 mr-2" />
              Buscar
            </Button>
            <Button size="sm" data-testid="button-add-client">
              <Plus className="w-4 h-4 mr-2" />
              Novo Cliente
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client, index) => (
            <Card key={client.id} className="glass-card border-border/20 hover:shadow-luxury transition-elegant" data-testid={`card-client-${client.id}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-bold">{client.name}</CardTitle>
                  {getStatusBadge(client.status)}
                </div>
                <CardDescription className="space-y-1">
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="w-4 h-4" />
                    <span>{client.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="w-4 h-4" />
                    <span>{client.phone}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-primary/5 rounded-lg">
                      <DollarSign className="w-5 h-5 mx-auto text-primary mb-1" />
                      <div className="text-sm font-bold" data-testid={`text-revenue-${client.id}`}>
                        {formatCurrency(client.totalRevenue)}
                      </div>
                      <div className="text-xs text-muted-foreground">Receita Total</div>
                    </div>
                    <div className="text-center p-3 bg-secondary/5 rounded-lg">
                      <MessageCircle className="w-5 h-5 mx-auto text-secondary mb-1" />
                      <div className="text-sm font-bold" data-testid={`text-conversations-${client.id}`}>
                        {client.conversationsCount}
                      </div>
                      <div className="text-xs text-muted-foreground">Conversas</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Plano: <span className="font-medium">{client.plan}</span></span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{client.lastContact}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="w-full" onClick={() => openClientDetails(client)} data-testid={`button-view-${client.id}`}>
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="glass-card border-border/20">
          <CardHeader>
            <CardTitle>Resumo dos Clientes</CardTitle>
            <CardDescription>Estatísticas gerais da sua base de clientes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-black gradient-text" data-testid="text-total-clients">{clients.length}</div>
                <div className="text-sm text-muted-foreground">Total de Clientes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black gradient-text" data-testid="text-active-clients">
                  {clients.filter(c => c.status === 'active').length}
                </div>
                <div className="text-sm text-muted-foreground">Clientes Ativos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black gradient-text" data-testid="text-total-revenue">
                  {formatCurrency(clients.reduce((sum, c) => sum + c.totalRevenue, 0))}
                </div>
                <div className="text-sm text-muted-foreground">Receita Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black gradient-text" data-testid="text-total-conversations">
                  {clients.reduce((sum, c) => sum + c.conversationsCount, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total de Conversas</div>
              </div>
            </div>
          </CardContent>
        </Card>

      </main>

      {/* Modal Detalhado do Cliente */}
      <Dialog open={isModalOpen} onOpenChange={closeModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text">
              Detalhes Completos do Cliente
            </DialogTitle>
          </DialogHeader>
          
          {selectedClient && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
              
              {/* Informações Pessoais */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span>Informações Pessoais</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Nome Completo:</span>
                    <span className="text-muted-foreground">{selectedClient.nome_completo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Email Principal:</span>
                    <span className="text-muted-foreground">{selectedClient.email_principal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Telefone:</span>
                    <span className="text-muted-foreground">{selectedClient.phone}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Status:</span>
                    {getAttendanceStatusBadge(selectedClient.status_atendimento)}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Ativo:</span>
                    {selectedClient.ativo ? 
                      <CheckCircle className="w-5 h-5 text-green-500" /> : 
                      <XCircle className="w-5 h-5 text-red-500" />
                    }
                  </div>
                </CardContent>
              </Card>

              {/* Informações de Contato */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="w-5 h-5" />
                    <span>Histórico de Contato</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Primeiro Contato:</span>
                    <span className="text-muted-foreground">{formatDateTime(selectedClient.primeiro_contato)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Último Contato:</span>
                    <span className="text-muted-foreground">{formatDateTime(selectedClient.ultimo_contato)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Última Atividade:</span>
                    <span className="text-muted-foreground">{formatDateTime(selectedClient.ultima_atividade)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Setor Atual:</span>
                    <span className="text-muted-foreground">{selectedClient.setor_atual || 'N/A'}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Informações de Reunião */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Video className="w-5 h-5" />
                    <span>Informações de Reunião</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Tipo de Reunião Atual:</span>
                    <span className="text-muted-foreground">{selectedClient.tipo_reuniao_atual || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">ID Reunião Atual:</span>
                    <span className="text-muted-foreground text-xs">{selectedClient.id_reuniao_atual || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Última Transcrição:</span>
                    <span className="text-muted-foreground">{formatDateTime(selectedClient.ultima_transcricao)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Estatísticas de Atividade */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5" />
                    <span>Estatísticas de Atividade</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Total de Registros:</span>
                    <Badge variant="outline">{selectedClient.total_registros}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Registros Dados Cliente:</span>
                    <Badge variant="outline">{selectedClient.registros_dados_cliente}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Mensagens no Chat:</span>
                    <Badge variant="outline">{selectedClient.total_mensagens_chat}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Transcrições:</span>
                    <Badge variant="outline">{selectedClient.total_transcricoes}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Fontes de Dados:</span>
                    <Badge variant="outline">{selectedClient.fontes_dados}</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Flags de Dados */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Database className="w-5 h-5" />
                    <span>Disponibilidade de Dados</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Tem Dados Cliente:</span>
                    {selectedClient.tem_dados_cliente ? 
                      <CheckCircle className="w-5 h-5 text-green-500" /> : 
                      <XCircle className="w-5 h-5 text-red-500" />
                    }
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Tem Histórico Chat:</span>
                    {selectedClient.tem_historico_chat ? 
                      <CheckCircle className="w-5 h-5 text-green-500" /> : 
                      <XCircle className="w-5 h-5 text-red-500" />
                    }
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Tem Transcrições:</span>
                    {selectedClient.tem_transcricoes ? 
                      <CheckCircle className="w-5 h-5 text-green-500" /> : 
                      <XCircle className="w-5 h-5 text-red-500" />
                    }
                  </div>
                </CardContent>
              </Card>

              {/* Mensagens do Cliente */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>Mensagens do Cliente</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                      {selectedClient.mensagens_cliente || 'Nenhuma mensagem disponível'}
                    </p>
                  </div>
                </CardContent>
              </Card>

            </div>
          )}
        </DialogContent>
      </Dialog>

    </div>
  );
};

export default ClientPage;