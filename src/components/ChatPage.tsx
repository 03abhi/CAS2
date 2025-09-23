import React, { useState, useEffect } from 'react';
import { Phone, Send, ArrowLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
}

const ChatPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const userInfo = location.state?.userInfo || { name: '', phone: '', email: '' };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: `Hi ${userInfo.name}! Welcome to CAS Classes. How can I help you today? 😊`,
      sender: 'agent',
      timestamp: new Date()
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('course') || message.includes('class')) {
      return "We offer courses for Foundation (Grade 8-10), CBSE, IIT-JEE, and NEET preparation. Which exam are you preparing for?";
    }
    if (message.includes('fee') || message.includes('price') || message.includes('cost')) {
      return "Our course fees vary based on the program. For detailed pricing, please call us at 8618197603 or visit our center.";
    }
    if (message.includes('time') || message.includes('schedule') || message.includes('batch')) {
      return "We have flexible batch timings! Morning, afternoon, and evening batches are available. What time works best for you?";
    }
    if (message.includes('location') || message.includes('address') || message.includes('where')) {
      return "We're located at: 1st Floor, CAS Classes, ELV Commercial Center, Whitefield Main Rd, Whitefield, Bengaluru. Near Whitefield Metro Station.";
    }
    if (message.includes('contact') || message.includes('phone') || message.includes('call')) {
      return "You can reach us at 8618197603 or email info@casclasses.com. We're available 9 AM - 8 PM, Monday to Saturday.";
    }
    if (message.includes('teacher') || message.includes('faculty') || message.includes('instructor')) {
      return "Our faculty includes IIT and NIT graduates with years of experience. We have experts in Physics, Chemistry, and Mathematics.";
    }
    if (message.includes('result') || message.includes('success') || message.includes('topper')) {
      return "Our students have achieved great results! We have JEE Main toppers with 98.5%ile, NEET rankers, and many success stories.";
    }
    if (message.includes('demo') || message.includes('trial') || message.includes('free')) {
      return "Yes! We offer free demo classes. You can attend a trial session to experience our teaching methodology. When would you like to schedule one?";
    }
    if (message.includes('admission') || message.includes('join') || message.includes('enroll')) {
      return "Great! To get started, please call us at 8618197603 or visit our center. We'll help you choose the right course and batch.";
    }
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! Welcome to CAS Classes. I'm here to help you with any questions about our courses and programs. What would you like to know?";
    }
    
    return "That's a great question! For more specific information, please call us at 8618197603 or visit our center. I'm here to help with any other questions!";
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      const userMessage: Message = {
        id: Date.now(),
        text: newMessage,
        sender: 'user',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage]);
      setNewMessage('');
      
      // Simulate typing
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const response: Message = {
          id: Date.now() + 1,
          text: getResponse(newMessage),
          sender: 'agent',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, response]);
      }, 1500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">C</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-400 border-2 border-white rounded-full"></div>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">CAS Classes</h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Online</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <a href="tel:8618197603" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <Phone className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 h-[600px] flex flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-md px-4 py-3 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-sm'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-bl-sm'
                }`}>
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-gray-700 px-4 py-3 rounded-2xl rounded-bl-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Input Area */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm border border-gray-200 dark:border-gray-600"
              />
              <button 
                onClick={sendMessage}
                disabled={!newMessage.trim()}
                className="p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full transition-all duration-200 transform hover:scale-105"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
