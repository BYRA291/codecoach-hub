import { useState } from "react";
import { X, User, Target, Clock, BookOpen, Calendar, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

interface StudentDetailsProps {
  student: any;
  onClose: () => void;
}

export function StudentDetails({ student, onClose }: StudentDetailsProps) {
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailContent, setEmailContent] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  
  const studentDetails = {
    totalQuestions: 156,
    accuracy: student.accuracy,
    difficultTopic: "Ponteiros em C",
    mostStudiedLanguage: "Python",
    totalTime: student.totalTime,
    lastActivity: "Resolveu 3 exercícios de Python - Arrays"
  };

  const handleSendEmail = () => {
    if (!emailSubject.trim() || !emailContent.trim()) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha o assunto e o conteúdo do email.",
        variant: "destructive"
      });
      return;
    }

    // Aqui você pode adicionar a lógica para enviar o email
    toast({
      title: "Email enviado!",
      description: `Email enviado para ${student.email || student.name}`,
    });
    
    setEmailOpen(false);
    setEmailContent("");
    setEmailSubject("");
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
        <CardHeader className="bg-gradient-primary text-primary-foreground">
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl flex items-center gap-2">
              <User className="h-5 w-5" />
              Detalhes de {student.name}
            </CardTitle>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose}
              className="text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Total de Questões */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <span className="font-medium">Total de Questões Respondidas</span>
              </div>
              <div className="text-2xl font-bold text-primary">{studentDetails.totalQuestions}</div>
            </div>

            {/* Taxa de Acertos */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-success" />
                <span className="font-medium">Taxa de Acertos</span>
              </div>
              <div className="flex items-center gap-2">
                <Progress value={studentDetails.accuracy} className="flex-1" />
                <span className="text-lg font-bold text-success">{studentDetails.accuracy}%</span>
              </div>
            </div>

            {/* Conteúdo com Mais Dificuldade */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-warning" />
                <span className="font-medium">Conteúdo com Mais Dificuldade</span>
              </div>
              <Badge variant="secondary" className="bg-warning-light text-warning">
                {studentDetails.difficultTopic}
              </Badge>
            </div>

            {/* Linguagem Mais Estudada */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="font-medium">Linguagem Mais Estudada</span>
              </div>
              <Badge variant="secondary" className="bg-primary-light text-primary">
                {studentDetails.mostStudiedLanguage}
              </Badge>
            </div>

            {/* Tempo Total */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span className="font-medium">Tempo Total na Plataforma</span>
              </div>
              <div className="text-xl font-bold text-primary">{studentDetails.totalTime}</div>
            </div>

            {/* Última Atividade */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Última Atividade</span>
              </div>
              <p className="text-sm text-muted-foreground">{studentDetails.lastActivity}</p>
              <p className="text-xs text-muted-foreground">{student.lastActivity}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6 pt-6 border-t">
            <Dialog open={emailOpen} onOpenChange={setEmailOpen}>
              <DialogTrigger asChild>
                <Button className="flex-1">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar Mensagem
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] z-[60]">
                <DialogHeader>
                  <DialogTitle>Enviar Email para {student.name}</DialogTitle>
                  <DialogDescription>
                    Email do aluno: {student.email || "email@exemplo.com"}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="subject">Assunto</Label>
                    <Input
                      id="subject"
                      placeholder="Digite o assunto do email..."
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea
                      id="message"
                      placeholder="Digite o conteúdo do email..."
                      value={emailContent}
                      onChange={(e) => setEmailContent(e.target.value)}
                      className="min-h-[150px]"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setEmailOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleSendEmail}>
                    <Send className="h-4 w-4 mr-2" />
                    Enviar Email
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="outline" className="flex-1">
              Sugerir Revisão
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}