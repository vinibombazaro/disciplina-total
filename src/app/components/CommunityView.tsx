"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Send, ThumbsUp, MessageCircle, TrendingUp, Users, Award, Flame } from "lucide-react"
import { UserProfile } from "../types"

interface CommunityViewProps {
  userProfile: UserProfile
  onBack: () => void
}

interface Post {
  id: string
  userId: string
  userName: string
  userLevel: number
  userStreak: number
  content: string
  timestamp: string
  likes: number
  comments: Comment[]
  likedBy: string[]
}

interface Comment {
  id: string
  userId: string
  userName: string
  content: string
  timestamp: string
}

export function CommunityView({ userProfile, onBack }: CommunityViewProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [newPost, setNewPost] = useState("")
  const [activeTab, setActiveTab] = useState<"feed" | "leaderboard">("feed")
  const [commentingOn, setCommentingOn] = useState<string | null>(null)
  const [newComment, setNewComment] = useState("")

  useEffect(() => {
    // Carregar posts do localStorage
    const savedPosts = localStorage.getItem("communityPosts")
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts))
    } else {
      // Posts de exemplo para demonstração
      const examplePosts: Post[] = [
        {
          id: "1",
          userId: "user1",
          userName: "Carlos Silva",
          userLevel: 8,
          userStreak: 45,
          content: "Completei 45 dias consecutivos! A disciplina está mudando minha vida. Quem mais está na luta? 💪",
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          likes: 12,
          comments: [
            {
              id: "c1",
              userId: "user2",
              userName: "Ana Costa",
              content: "Parabéns! Estou no dia 30, inspirador ver sua evolução!",
              timestamp: new Date(Date.now() - 1800000).toISOString()
            }
          ],
          likedBy: []
        },
        {
          id: "2",
          userId: "user2",
          userName: "Ana Costa",
          userLevel: 5,
          userStreak: 30,
          content: "Dica: comecei a fazer os treinos pela manhã e minha energia durante o dia melhorou muito! 🌅",
          timestamp: new Date(Date.now() - 7200000).toISOString(),
          likes: 8,
          comments: [],
          likedBy: []
        }
      ]
      setPosts(examplePosts)
      localStorage.setItem("communityPosts", JSON.stringify(examplePosts))
    }
  }, [])

  const handleCreatePost = () => {
    if (!newPost.trim()) return

    const post: Post = {
      id: Date.now().toString(),
      userId: userProfile.name,
      userName: userProfile.name,
      userLevel: userProfile.level,
      userStreak: userProfile.streak,
      content: newPost,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: [],
      likedBy: []
    }

    const updatedPosts = [post, ...posts]
    setPosts(updatedPosts)
    localStorage.setItem("communityPosts", JSON.stringify(updatedPosts))
    setNewPost("")
  }

  const handleLike = (postId: string) => {
    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        const hasLiked = post.likedBy.includes(userProfile.name)
        return {
          ...post,
          likes: hasLiked ? post.likes - 1 : post.likes + 1,
          likedBy: hasLiked 
            ? post.likedBy.filter(name => name !== userProfile.name)
            : [...post.likedBy, userProfile.name]
        }
      }
      return post
    })
    setPosts(updatedPosts)
    localStorage.setItem("communityPosts", JSON.stringify(updatedPosts))
  }

  const handleComment = (postId: string) => {
    if (!newComment.trim()) return

    const comment: Comment = {
      id: Date.now().toString(),
      userId: userProfile.name,
      userName: userProfile.name,
      content: newComment,
      timestamp: new Date().toISOString()
    }

    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, comment]
        }
      }
      return post
    })

    setPosts(updatedPosts)
    localStorage.setItem("communityPosts", JSON.stringify(updatedPosts))
    setNewComment("")
    setCommentingOn(null)
  }

  const getLeaderboard = () => {
    // Criar leaderboard com dados dos posts + usuário atual
    const allUsers = new Map<string, { name: string; level: number; streak: number; totalWorkouts: number }>()
    
    // Adicionar usuário atual
    allUsers.set(userProfile.name, {
      name: userProfile.name,
      level: userProfile.level,
      streak: userProfile.streak,
      totalWorkouts: userProfile.totalWorkouts
    })

    // Adicionar usuários dos posts
    posts.forEach(post => {
      if (!allUsers.has(post.userName)) {
        allUsers.set(post.userName, {
          name: post.userName,
          level: post.userLevel,
          streak: post.userStreak,
          totalWorkouts: post.userLevel * 10 // Estimativa
        })
      }
    })

    return Array.from(allUsers.values())
      .sort((a, b) => b.streak - a.streak)
      .slice(0, 10)
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins}min atrás`
    if (diffHours < 24) return `${diffHours}h atrás`
    return `${diffDays}d atrás`
  }

  return (
    <div className="min-h-screen bg-slate-900 text-gray-100">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center hover:border-orange-500/50 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-white">Comunidade</h1>
              <p className="text-xs text-gray-400">Conecte-se com outros guerreiros</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Users className="w-4 h-4 text-orange-400" />
            <span>{getLeaderboard().length} membros</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-slate-700">
          <button
            onClick={() => setActiveTab("feed")}
            className={`flex-1 py-3 text-sm font-semibold transition-all ${
              activeTab === "feed"
                ? "text-orange-400 border-b-2 border-orange-400"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            Feed
          </button>
          <button
            onClick={() => setActiveTab("leaderboard")}
            className={`flex-1 py-3 text-sm font-semibold transition-all ${
              activeTab === "leaderboard"
                ? "text-orange-400 border-b-2 border-orange-400"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            Ranking
          </button>
        </div>
      </div>

      <div className="p-4 pb-24">
        {activeTab === "feed" ? (
          <>
            {/* Create Post */}
            <div className="mb-6 bg-slate-800 border border-slate-700 rounded-2xl p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center font-bold text-white">
                  {userProfile.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <Textarea
                    placeholder="Compartilhe sua evolução, dicas ou motivação..."
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    className="bg-slate-900 border-slate-600 text-white placeholder:text-gray-500 resize-none"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Award className="w-4 h-4 text-orange-400" />
                  <span>Nível {userProfile.level}</span>
                  <Flame className="w-4 h-4 text-orange-400 ml-2" />
                  <span>{userProfile.streak} dias</span>
                </div>
                <Button
                  onClick={handleCreatePost}
                  disabled={!newPost.trim()}
                  className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Publicar
                </Button>
              </div>
            </div>

            {/* Posts Feed */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="bg-slate-800 border border-slate-700 rounded-2xl p-4 hover:border-slate-600 transition-all"
                >
                  {/* Post Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center font-bold text-white">
                      {post.userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-white">{post.userName}</h3>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-400">{formatTimestamp(post.timestamp)}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                        <div className="flex items-center gap-1">
                          <Award className="w-3 h-3 text-orange-400" />
                          <span>Nível {post.userLevel}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Flame className="w-3 h-3 text-orange-400" />
                          <span>{post.userStreak} dias</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <p className="text-gray-200 mb-4 leading-relaxed">{post.content}</p>

                  {/* Post Actions */}
                  <div className="flex items-center gap-4 pt-3 border-t border-slate-700">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-2 text-sm transition-all hover:scale-110 ${
                        post.likedBy.includes(userProfile.name)
                          ? "text-orange-400"
                          : "text-gray-400 hover:text-orange-400"
                      }`}
                    >
                      <ThumbsUp className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </button>
                    <button
                      onClick={() => setCommentingOn(commentingOn === post.id ? null : post.id)}
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-orange-400 transition-all hover:scale-110"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments.length}</span>
                    </button>
                  </div>

                  {/* Comments */}
                  {post.comments.length > 0 && (
                    <div className="mt-4 space-y-3 pt-3 border-t border-slate-700">
                      {post.comments.map((comment) => (
                        <div key={comment.id} className="flex gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center font-bold text-white text-xs">
                            {comment.userName.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1 bg-slate-900 rounded-xl p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-semibold text-white">{comment.userName}</span>
                              <span className="text-xs text-gray-400">{formatTimestamp(comment.timestamp)}</span>
                            </div>
                            <p className="text-sm text-gray-300">{comment.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Comment Input */}
                  {commentingOn === post.id && (
                    <div className="mt-4 flex gap-2">
                      <Textarea
                        placeholder="Escreva um comentário..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="bg-slate-900 border-slate-600 text-white placeholder:text-gray-500 resize-none text-sm"
                        rows={2}
                      />
                      <Button
                        onClick={() => handleComment(post.id)}
                        disabled={!newComment.trim()}
                        className="bg-orange-500 hover:bg-orange-600 text-white"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}

              {posts.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Nenhuma publicação ainda.</p>
                  <p className="text-sm text-gray-500 mt-2">Seja o primeiro a compartilhar sua jornada!</p>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Leaderboard */
          <div className="space-y-3">
            <div className="bg-gradient-to-br from-orange-500/20 to-red-600/20 border border-orange-500/30 rounded-2xl p-4 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-6 h-6 text-orange-400" />
                <h2 className="text-lg font-bold text-white">Top 10 Guerreiros</h2>
              </div>
              <p className="text-sm text-gray-300">Ranking baseado em sequência de dias</p>
            </div>

            {getLeaderboard().map((user, index) => (
              <div
                key={user.name}
                className={`bg-slate-800 border rounded-2xl p-4 transition-all hover:border-orange-500/50 ${
                  user.name === userProfile.name ? "border-orange-500/50 bg-orange-500/5" : "border-slate-700"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    index === 0 ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-white" :
                    index === 1 ? "bg-gradient-to-br from-gray-300 to-gray-400 text-slate-900" :
                    index === 2 ? "bg-gradient-to-br from-orange-400 to-orange-600 text-white" :
                    "bg-slate-700 text-gray-300"
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white">{user.name}</h3>
                      {user.name === userProfile.name && (
                        <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full">Você</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                      <div className="flex items-center gap-1">
                        <Award className="w-3 h-3 text-orange-400" />
                        <span>Nível {user.level}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-orange-400" />
                        <span>{user.totalWorkouts} treinos</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-orange-400 font-bold text-lg">
                      <Flame className="w-5 h-5" />
                      <span>{user.streak}</span>
                    </div>
                    <p className="text-xs text-gray-400">dias</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
