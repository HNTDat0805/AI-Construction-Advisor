import { createFileRoute } from "@tanstack/react-router"
import { useQueryClient } from "@tanstack/react-query"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ConstructionSurveyForm } from "@/components/Surveys/ConstructionSurveyForm"
import { SurveyList } from "@/components/Surveys/SurveyList"
import { ClipboardList, List } from "lucide-react"

export const Route = createFileRoute("/_layout/surveys")({
  component: SurveysPage,
  head: () => ({
    meta: [
      {
        title: "Khảo sát nhu cầu xây dựng - AI Construction Advisor",
      },
    ],
  }),
})

function SurveysPage() {
  const queryClient = useQueryClient()

  const handleSurveySuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["construction-surveys"] })
  }

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full pb-12">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Khảo Sát Nhu Cầu & Khu Đất</h1>
        <p className="text-muted-foreground">
          Nhập thông tin khu đất, quy mô xây dựng và ngân sách để bắt đầu phân tích tư vấn thi công.
        </p>
      </div>

      <Tabs defaultValue="form" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="form" className="gap-2">
            <ClipboardList className="h-4 w-4" />
            Nhập khảo sát
          </TabsTrigger>
          <TabsTrigger value="list" className="gap-2">
            <List className="h-4 w-4" />
            Danh sách đã lưu
          </TabsTrigger>
        </TabsList>

        <TabsContent value="form" className="mt-6">
          <ConstructionSurveyForm onSuccess={handleSurveySuccess} />
        </TabsContent>

        <TabsContent value="list" className="mt-6">
          <SurveyList />
        </TabsContent>
      </Tabs>
    </div>
  )
}
