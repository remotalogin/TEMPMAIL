import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Copy, Mail, RefreshCw, Clock, User, FileText } from 'lucide-react'
import './App.css'

function App() {
  const [emailAddress, setEmailAddress] = useState('')
  const [token, setToken] = useState('')
  const [emails, setEmails] = useState([])
  const [selectedEmail, setSelectedEmail] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [copySuccess, setCopySuccess] = useState(false)

  // Configuração da API - usa funções serverless em produção ou proxy local em desenvolvimento
  const API_URL = process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3001'

  // Criar nova caixa de entrada
  const createInbox = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`${API_URL}/api/inbox/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setEmailAddress(data.address)
        setToken(data.token)
        setEmails([])
        setSelectedEmail(null)
      } else {
        console.error('Erro ao criar caixa de entrada:', response.statusText)
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Buscar emails usando o proxy local
  const fetchEmails = async () => {
    if (!token) return
    
    setIsRefreshing(true)
    try {
      const response = await fetch(`${API_URL}/api/inbox?token=${token}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        
        // Transformar os dados da API para o formato esperado pela aplicação
        const formattedEmails = (data.emails || []).map((email, index) => ({
          id: index + 1,
          from: email.from || email.sender,
          to: email.to || email.recipient,
          subject: email.subject,
          body: email.body || email.text,
          html: email.html,
          date: email.date ? new Date(email.date).toISOString() : new Date().toISOString()
        }))
        
        setEmails(formattedEmails)
      } else {
        console.error('Erro ao buscar emails:', response.statusText)
        // Manter emails vazios em caso de erro
        setEmails([])
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      // Manter emails vazios em caso de erro
      setEmails([])
    } finally {
      setIsRefreshing(false)
    }
  }

  // Copiar email para clipboard
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    } catch (error) {
      console.error('Erro ao copiar:', error)
    }
  }

  // Formatar data
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('pt-BR')
  }

  // Criar caixa de entrada ao carregar a página
  useEffect(() => {
    createInbox()
  }, [])

  // Buscar emails imediatamente após criar a caixa de entrada
  useEffect(() => {
    if (token) {
      fetchEmails()
    }
  }, [token])

  // Atualizar emails automaticamente a cada 30 segundos
  useEffect(() => {
    if (token) {
      const interval = setInterval(fetchEmails, 30000)
      return () => clearInterval(interval)
    }
  }, [token])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
            <Mail className="h-8 w-8 text-blue-600" />
            TempMail
          </h1>
          <p className="text-gray-600">Email temporário seguro e anônimo</p>
        </div>

        {/* Email Address Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Seu Email Temporário
            </CardTitle>
            <CardDescription>
              Use este endereço para receber emails temporários
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex-1 p-3 bg-gray-50 rounded-lg border font-mono text-sm">
                {isLoading ? 'Gerando...' : emailAddress || 'Carregando...'}
              </div>
              <Button
                onClick={copyToClipboard}
                disabled={!emailAddress || isLoading}
                variant={copySuccess ? "default" : "outline"}
                size="sm"
              >
                <Copy className="h-4 w-4 mr-1" />
                {copySuccess ? 'Copiado!' : 'Copiar'}
              </Button>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={createInbox}
                disabled={isLoading}
                variant="outline"
                size="sm"
              >
                <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? 'animate-spin' : ''}`} />
                Novo Email
              </Button>
              <Button
                onClick={fetchEmails}
                disabled={!token || isRefreshing}
                variant="outline"
                size="sm"
              >
                <RefreshCw className={`h-4 w-4 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
                Atualizar
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Email List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Emails Recebidos
                {emails.length > 0 && (
                  <Badge variant="secondary">{emails.length}</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {emails.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Mail className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Nenhum email recebido ainda</p>
                  <p className="text-sm">Os emails aparecerão aqui automaticamente</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {emails.map((email) => (
                    <div
                      key={email.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                        selectedEmail?.id === email.id ? 'bg-blue-50 border-blue-200' : ''
                      }`}
                      onClick={() => setSelectedEmail(email)}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <span className="font-medium text-sm truncate">{email.from}</span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDate(email.date)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 truncate">{email.subject}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Email Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Conteúdo do Email
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedEmail ? (
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">De:</div>
                    <div className="font-medium">{selectedEmail.from}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Para:</div>
                    <div className="font-medium">{selectedEmail.to}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Assunto:</div>
                    <div className="font-medium">{selectedEmail.subject}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Data:</div>
                    <div>{formatDate(selectedEmail.date)}</div>
                  </div>
                  <Separator />
                  <div>
                    <div className="text-sm text-gray-500 mb-2">Conteúdo:</div>
                    <div className="p-3 bg-gray-50 rounded-lg whitespace-pre-wrap">
                      {selectedEmail.body}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Selecione um email para ver o conteúdo</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>TempMail - Emails temporários seguros e anônimos</p>
        </div>
      </div>
    </div>
  )
}

export default App
