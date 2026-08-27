import { useQuery } from "@tanstack/react-query"
import { ConstructionSurveysService, type ConstructionSurveyPublic } from "@/client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, User, Home, DollarSign, Calendar, Search, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

function getSurveysQueryOptions() {
  return {
    queryKey: ["construction-surveys"],
    queryFn: async () => {
      const res = await ConstructionSurveysService.surveysReadConstructionSurveys({
        query: { skip: 0, limit: 100 },
      })
      return res.data
    },
  }
}

export function SurveyList() {
  const { data, isLoading, isError, refetch } = useQuery(getSurveysQueryOptions())

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
        <RefreshCw className="h-8 w-8 animate-spin mb-2 text-primary" />
        <p>Đang tải danh sách khảo sát...</p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-destructive">
        <p>Không thể tải danh sách khảo sát.</p>
        <Button variant="outline" size="sm" onClick={() => refetch()} className="mt-4">
          Thử lại
        </Button>
      </div>
    )
  }

  const surveys = data?.data || []

  if (surveys.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="rounded-full bg-muted p-4 mb-4">
          <Search className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold">Chưa có khảo sát nào</h3>
        <p className="text-sm text-muted-foreground">Hãy tạo khảo sát đầu tiên bằng form bên trên.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Danh sách khảo sát đã lưu ({data?.count || 0})</h2>
        <Button variant="ghost" size="sm" onClick={() => refetch()} className="gap-1 text-xs">
          <RefreshCw className="h-3.5 w-3.5" />
          Làm mới
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {surveys.map((survey: ConstructionSurveyPublic) => (
          <Card key={survey.id} className="hover:border-primary/50 transition-colors shadow-xs">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base font-semibold">
                    Khu đất {survey.land_area} m²
                  </CardTitle>
                  <CardDescription className="text-xs font-mono">
                    ID: {survey.id.slice(0, 8)}...
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {survey.number_of_floors} Tầng
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-2 text-sm">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>
                    {survey.land_length}m × {survey.land_width}m
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <User className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>Tuổi: {survey.owner_age}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Home className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>
                    {survey.bedroom_count} PN • {survey.bathroom_count} PT
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-semibold text-primary">
                  <DollarSign className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {new Intl.NumberFormat("vi-VN", {
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(survey.budget)}{" "}
                    VNĐ
                  </span>
                </div>
              </div>

              {survey.additional_requirements && (
                <p className="text-xs text-muted-foreground italic line-clamp-2 border-t pt-2 mt-2">
                  "{survey.additional_requirements}"
                </p>
              )}

              {survey.created_at && (
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground pt-1">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(survey.created_at).toLocaleDateString("vi-VN")}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
