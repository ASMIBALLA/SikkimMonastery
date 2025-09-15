"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bot, X, Send, Sparkles, Mountain, MapPin, Calendar, Users } from "lucide-react"

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}

const demoResponses = [
  "Welcome to Sikkim's monasteries! I can help you discover the rich heritage of places like Rumtek, Pemayangtse, and Tashiding. What would you like to explore?",
  "Rumtek Monastery is the seat of the Karma Kagyu lineage, built in the 1960s. It houses incredible thangka paintings and golden stupas. The best time to visit is early morning for prayers.",
  "Pemayangtse means 'Perfect Sublime Lotus' and is one of Sikkim's oldest monasteries. Don't miss the wooden sculpture of Guru Rinpoche's celestial palace on the top floor!",
  "The Bumchu festival at Tashiding is truly magical - monks reveal sacred water that's been sealed for a year. The level of water is believed to predict the coming year's fortune.",
  "For cultural etiquette: dress modestly, remove shoes before entering prayer halls, don't point at statues, and maintain silence during prayers. Photography rules vary by monastery.",
  "The best months to visit are October-December and March-May. Monsoon season (June-September) can make mountain roads challenging but offers lush green landscapes.",
]

export function AIHeritageGuide() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Add welcome message when chatbot opens
      setTimeout(() => {
        addBotMessage(demoResponses[0])
      }, 500)
    }
  }, [isOpen])

  const addBotMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: true,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const addUserMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    addUserMessage(inputValue)
    setInputValue("")
    setIsTyping(true)

    // Simulate bot response
    setTimeout(
      () => {
        const randomResponse = demoResponses[Math.floor(Math.random() * demoResponses.length)]
        addBotMessage(randomResponse)
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const quickQuestions = [
    { icon: Mountain, text: "Tell me about Rumtek Monastery" },
    { icon: Calendar, text: "When is the best time to visit?" },
    { icon: Users, text: "What are the cultural etiquette rules?" },
    { icon: MapPin, text: "How do I plan my monastery route?" },
  ]

  return (
    <>
      {/* Floating AI Guide Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="h-14 w-14 rounded-full bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 shadow-xl animate-pulse-gentle group"
        >
          <div className="relative">
            <Sparkles className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-ping" />
          </div>
        </Button>
      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-4 pointer-events-none">
          <Card className="w-full max-w-md h-[600px] bg-white shadow-2xl border-0 animate-slide-in-up pointer-events-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-primary/10 to-secondary/10">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-secondary to-secondary/80 p-2 rounded-full">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">AI Heritage Guide</h3>
                  <p className="text-sm text-muted-foreground">Explore Sikkim's monasteries</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 p-0 hover:bg-destructive/10"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4 h-[400px]">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl ${
                        message.isBot
                          ? "bg-gradient-to-r from-primary/10 to-secondary/10 text-foreground"
                          : "bg-gradient-to-r from-secondary to-secondary/80 text-white"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-3 rounded-2xl">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Questions */}
                {messages.length === 1 && !isTyping && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground text-center">Quick questions:</p>
                    {quickQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="w-full justify-start text-left h-auto p-3 bg-gradient-to-r from-primary/5 to-secondary/5 hover:from-primary/10 hover:to-secondary/10 border-primary/20"
                        onClick={() => {
                          addUserMessage(question.text)
                          setIsTyping(true)
                          setTimeout(() => {
                            const randomResponse = demoResponses[Math.floor(Math.random() * demoResponses.length)]
                            addBotMessage(randomResponse)
                            setIsTyping(false)
                          }, 1000)
                        }}
                      >
                        <question.icon className="w-4 h-4 mr-2 text-primary" />
                        <span className="text-sm">{question.text}</span>
                      </Button>
                    ))}
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t bg-gradient-to-r from-primary/5 to-secondary/5">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about monasteries, festivals, or culture..."
                  className="flex-1 bg-white border-primary/20 focus:border-primary"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  )
}
