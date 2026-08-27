import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import {
  MapPin,
  User,
  Home,
  DollarSign,
  FileText,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
} from "lucide-react"

import { ConstructionSurveysService, type ConstructionSurveyPublic } from "@/client"
import { LoadingButton } from "@/components/ui/loading-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const surveySchema = z
  .object({
    land_area: z.coerce.number().gt(0, "Diện tích khu đất phải lớn hơn 0 m²"),
    land_length: z.coerce.number().gt(0, "Chiều dài khu đất phải lớn hơn 0 m"),
    land_width: z.coerce.number().gt(0, "Chiều rộng khu đất phải lớn hơn 0 m"),
    owner_age: z.coerce
      .number()
      .int("Tuổi phải là số nguyên")
      .gt(0, "Tuổi gia chủ phải lớn hơn 0")
      .lte(120, "Tuổi gia chủ không hợp lệ"),
    number_of_floors: z.coerce
      .number()
      .int("Số tầng phải là số nguyên")
      .gte(1, "Số tầng mong muốn phải từ 1 trở lên"),
    bedroom_count: z.coerce
      .number()
      .int("Số phòng ngủ phải là số nguyên")
      .gte(0, "Số phòng ngủ không được âm"),
    bathroom_count: z.coerce
      .number()
      .int("Số phòng tắm phải là số nguyên")
      .gte(0, "Số phòng tắm không được âm"),
    budget: z.coerce.number().gt(0, "Ngân sách dự kiến phải lớn hơn 0 VNĐ"),
    additional_requirements: z.string().optional().default(""),
  })
  .refine(
    (data) => {
      if (data.land_area && data.land_length && data.land_width) {
        const expectedArea = data.land_length * data.land_width
        const diff = Math.abs(data.land_area - expectedArea)
        if (expectedArea > 0 && diff / expectedArea > 0.25 && diff > 5) {
          return false
        }
      }
      return true
    },
    {
      message: "Diện tích khu đất không khớp với chiều dài × chiều rộng (chênh lệch quá lớn).",
      path: ["land_area"],
    }
  )

export type SurveyFormValues = z.infer<typeof surveySchema>

interface ConstructionSurveyFormProps {
  onSuccess?: (survey: ConstructionSurveyPublic) => void
}

export function ConstructionSurveyForm({ onSuccess }: ConstructionSurveyFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)
  const [submittedSurvey, setSubmittedSurvey] = useState<ConstructionSurveyPublic | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(surveySchema),
    defaultValues: {
      land_area: 80,
      land_length: 16,
      land_width: 5,
      owner_age: 35,
      number_of_floors: 2,
      bedroom_count: 3,
      bathroom_count: 2,
      budget: 1500000000,
      additional_requirements: "",
    },
  })

  const onSubmit = async (values: SurveyFormValues) => {
    setIsSubmitting(true)
    setApiError(null)

    try {
      const response = await ConstructionSurveysService.surveysCreateConstructionSurvey({
        body: {
          land_area: values.land_area,
          land_length: values.land_length,
          land_width: values.land_width,
          owner_age: values.owner_age,
          number_of_floors: values.number_of_floors,
          bedroom_count: values.bedroom_count,
          bathroom_count: values.bathroom_count,
          budget: values.budget,
          additional_requirements: values.additional_requirements || null,
        },
      })

      const createdSurvey = response.data
      setSubmittedSurvey(createdSurvey)
      toast.success("Đã lưu khảo sát nhu cầu xây nhà thành công!")
      if (onSuccess) {
        onSuccess(createdSurvey)
      }
    } catch (err: any) {
      const detail = err?.body?.detail || err?.message || "Đã xảy ra lỗi khi gửi khảo sát"
      let errorMessage = detail
      if (Array.isArray(detail)) {
        errorMessage = detail.map((d: any) => d.msg || JSON.stringify(d)).join(", ")
      }
      setApiError(errorMessage)
      toast.error(`Không thể lưu khảo sát: ${errorMessage}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCreateNew = () => {
    setSubmittedSurvey(null)
    setApiError(null)
    reset()
  }

  if (submittedSurvey) {
    return (
      <Card className="border-emerald-500/30 bg-emerald-500/5 shadow-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          </div>
          <CardTitle className="text-2xl text-emerald-600 dark:text-emerald-400">
            Khảo sát đã được lưu thành công!
          </CardTitle>
          <CardDescription>
            Mã khảo sát (Survey ID):{" "}
            <code className="rounded bg-muted px-2 py-1 font-mono font-bold text-foreground">
              {submittedSurvey.id}
            </code>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 rounded-lg bg-background/60 p-4 sm:grid-cols-2">
            <div>
              <span className="text-xs text-muted-foreground">Khu đất:</span>
              <p className="font-medium">
                {submittedSurvey.land_area} m² ({submittedSurvey.land_length}m × {submittedSurvey.land_width}m)
              </p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Tuổi gia chủ:</span>
              <p className="font-medium">{submittedSurvey.owner_age} tuổi</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Quy mô công trình:</span>
              <p className="font-medium">
                {submittedSurvey.number_of_floors} tầng • {submittedSurvey.bedroom_count} PN • {submittedSurvey.bathroom_count} PT
              </p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Ngân sách dự kiến:</span>
              <p className="font-medium text-primary">
                {new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(submittedSurvey.budget)}
              </p>
            </div>
            {submittedSurvey.additional_requirements && (
              <div className="sm:col-span-2">
                <span className="text-xs text-muted-foreground">Yêu cầu riêng:</span>
                <p className="italic">{submittedSurvey.additional_requirements}</p>
              </div>
            )}
          </div>
          <div className="flex justify-end pt-2">
            <LoadingButton onClick={handleCreateNew} variant="outline" className="gap-2">
              <PlusCircle className="h-4 w-4" />
              Tạo khảo sát mới
            </LoadingButton>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="shadow-lg border-muted">
      <CardHeader>
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Form Khảo Sát Nhu Cầu & Khu Đất
        </CardTitle>
        <CardDescription>
          Vui lòng nhập chính xác các thông tin khu đất và nhu cầu xây dựng để hệ thống tư vấn giải pháp tối ưu.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {apiError && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Lỗi Submit</AlertTitle>
            <AlertDescription>{apiError}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Group 1: Thông tin khu đất */}
          <div className="rounded-lg border p-4 bg-muted/20 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <MapPin className="h-4 w-4" />
              <span>1. Thông tin khu đất</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="land_area">
                  Diện tích đất (m²) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="land_area"
                  type="number"
                  step="0.1"
                  placeholder="Ví dụ: 80"
                  disabled={isSubmitting}
                  {...register("land_area")}
                />
                {errors.land_area && (
                  <p className="text-xs font-medium text-destructive">{errors.land_area.message as string}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="land_length">
                  Chiều dài khu đất (m) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="land_length"
                  type="number"
                  step="0.1"
                  placeholder="Ví dụ: 16"
                  disabled={isSubmitting}
                  {...register("land_length")}
                />
                {errors.land_length && (
                  <p className="text-xs font-medium text-destructive">{errors.land_length.message as string}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="land_width">
                  Chiều rộng khu đất (m) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="land_width"
                  type="number"
                  step="0.1"
                  placeholder="Ví dụ: 5"
                  disabled={isSubmitting}
                  {...register("land_width")}
                />
                {errors.land_width && (
                  <p className="text-xs font-medium text-destructive">{errors.land_width.message as string}</p>
                )}
              </div>
            </div>
          </div>

          {/* Group 2: Thông tin gia chủ */}
          <div className="rounded-lg border p-4 bg-muted/20 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <User className="h-4 w-4" />
              <span>2. Thông tin gia chủ</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="owner_age">
                  Tuổi gia chủ <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="owner_age"
                  type="number"
                  placeholder="Ví dụ: 35"
                  disabled={isSubmitting}
                  {...register("owner_age")}
                />
                {errors.owner_age && (
                  <p className="text-xs font-medium text-destructive">{errors.owner_age.message as string}</p>
                )}
              </div>
            </div>
          </div>

          {/* Group 3: Nhu cầu công trình */}
          <div className="rounded-lg border p-4 bg-muted/20 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Home className="h-4 w-4" />
              <span>3. Nhu cầu công trình</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="number_of_floors">
                  Số tầng mong muốn <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="number_of_floors"
                  type="number"
                  placeholder="Ví dụ: 2"
                  disabled={isSubmitting}
                  {...register("number_of_floors")}
                />
                {errors.number_of_floors && (
                  <p className="text-xs font-medium text-destructive">{errors.number_of_floors.message as string}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="bedroom_count">
                  Số phòng ngủ <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="bedroom_count"
                  type="number"
                  placeholder="Ví dụ: 3"
                  disabled={isSubmitting}
                  {...register("bedroom_count")}
                />
                {errors.bedroom_count && (
                  <p className="text-xs font-medium text-destructive">{errors.bedroom_count.message as string}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="bathroom_count">
                  Số phòng tắm <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="bathroom_count"
                  type="number"
                  placeholder="Ví dụ: 2"
                  disabled={isSubmitting}
                  {...register("bathroom_count")}
                />
                {errors.bathroom_count && (
                  <p className="text-xs font-medium text-destructive">{errors.bathroom_count.message as string}</p>
                )}
              </div>
            </div>
          </div>

          {/* Group 4: Ngân sách */}
          <div className="rounded-lg border p-4 bg-muted/20 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <DollarSign className="h-4 w-4" />
              <span>4. Ngân sách</span>
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget">
                Ngân sách dự kiến (VNĐ) <span className="text-destructive">*</span>
              </Label>
              <Input
                id="budget"
                type="number"
                step="1000000"
                placeholder="Ví dụ: 1500000000 (1.5 tỷ)"
                disabled={isSubmitting}
                {...register("budget")}
              />
              {errors.budget && (
                <p className="text-xs font-medium text-destructive">{errors.budget.message as string}</p>
              )}
            </div>
          </div>

          {/* Group 5: Yêu cầu thêm */}
          <div className="rounded-lg border p-4 bg-muted/20 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <FileText className="h-4 w-4" />
              <span>5. Yêu cầu thêm / Ghi chú đặc biệt</span>
            </div>
            <div className="space-y-2">
              <Label htmlFor="additional_requirements">Yêu cầu riêng</Label>
              <textarea
                id="additional_requirements"
                rows={3}
                placeholder="Ví dụ: Có gara ô tô, phòng thờ ở tầng tum, giếng trời thông thoáng..."
                disabled={isSubmitting}
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                {...register("additional_requirements")}
              />
              {errors.additional_requirements && (
                <p className="text-xs font-medium text-destructive">
                  {errors.additional_requirements.message as string}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <LoadingButton type="submit" loading={isSubmitting} size="lg" className="w-full sm:w-auto">
              Gửi Khảo Sát
            </LoadingButton>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
