src/hooks/vms/useVMSManagement.ts:48:80 - error TS2339: Property 'updatePass' does not exist on type 'StoreHookReturn<{ visitors: never[]; currentVisitor: null; isLoading: boolean; error: null; }>'.

48   const { visitors, passes, addVisitor, updateVisitor, deleteVisitor, addPass, updatePass, deletePass } = useVisitorStore();
                                                                                  ~~~~~~~~~~     

src/hooks/vms/useVMSManagement.ts:48:92 - error TS2339: Property 'deletePass' does not exist on type 'StoreHookReturn<{ visitors: never[]; currentVisitor: null; isLoading: boolean; error: null; }>'.

48   const { visitors, passes, addVisitor, updateVisitor, deleteVisitor, addPass, updatePass, deletePass } = useVisitorStore();
                                                                                              ~~~~~~~~~~

src/hooks/vms/useVMSManagement.ts:84:7 - error TS2322: Type 'string | undefined' is not assignable to type '"visitor" | "contractor" | "service" | "delivery" | undefined'.
  Type 'string' is not assignable to type '"visitor" | "contractor" | "service" | "delivery" | undefined'.

84       type: filters.passes.type || undefined,
         ~~~~

  src/utils/vms/passUtils.ts:11:3
    11   type?: 'visitor' | 'contractor' | 'delivery' | 'service';
         ~~~~
    The expected type comes from property 'type' which is declared here on type 'PassFilters'    

src/hooks/vms/useVMSManagement.ts:93:7 - error TS2739: Type 'VisitorStats' is missing the following properties from type '{ total: number; checkedIn: number; checkedOut: number; expected: number; blacklisted: number; }': total, blacklisted

93       visitors: visitorStats,
         ~~~~~~~~

  src/hooks/vms/useVMSManagement.ts:31:3
    31   visitors: {
         ~~~~~~~~
    The expected type comes from property 'visitors' which is declared here on type 'VMSStats'   

src/hooks/vms/useVMSManagement.ts:94:7 - error TS2739: Type 'PassAnalytics' is missing the following properties from type '{ total: number; active: number; expired: number; revoked: number; expiringSoon: number; }': total, active, expired, revoked

94       passes: passStats,
         ~~~~~~

  src/hooks/vms/useVMSManagement.ts:38:3
    38   passes: {
         ~~~~~~
    The expected type comes from property 'passes' which is declared here on type 'VMSStats'     

src/hooks/workers/useScheduling.ts:295:24 - error TS2345: Argument of type 'unknown' is not assignable to parameter of type 'SetStateAction<ScheduleAnalytics | null>'.

295       setAnalyticsData(analytics);
                           ~~~~~~~~~

src/hooks/workers/useScheduling.ts:382:20 - error TS2345: Argument of type 'ScheduleConflict[]' is not assignable to parameter of type 'SetStateAction<ScheduleConflict[]>'.
  Type 'ScheduleConflict[]' is not assignable to type 'ScheduleConflict[]'. Two different types with this name exist, but they are unrelated.
    Type 'ScheduleConflict' is missing the following properties from type 'ScheduleConflict': id, shiftId, date, description

382       setConflicts(detectedConflicts);
                       ~~~~~~~~~~~~~~~~~

src/lib/validation/schedulingValidation.ts:129:29 - error TS2339: Property 'duration' does not exist on type 'Shift'.

129   if (weeklyHours + (shift?.duration || 0) > SCHEDULING_CONSTANTS.MAX_HOURS_PER_WEEK) {      
                                ~~~~~~~~

src/lib/validation/schedulingValidation.ts:327:5 - error TS2367: This comparison appears to be unintentional because the types '"completed" | "scheduled" | "absent" | "late"' and '"time_off"' have no overlap.

327     s.status === 'time_off' &&
        ~~~~~~~~~~~~~~~~~~~~~~~

src/lib/validation/schedulingValidation.ts:348:7 - error TS18046: 'constraints' is of type 'unknown'.

348   if (constraints.maxHoursPerWeek > SCHEDULING_CONSTANTS.MAX_HOURS_PER_WEEK) {
          ~~~~~~~~~~~

src/lib/validation/schedulingValidation.ts:352:7 - error TS18046: 'constraints' is of type 'unknown'.

352   if (constraints.minBreakDuration < SCHEDULING_CONSTANTS.MIN_BREAK_DURATION) {
          ~~~~~~~~~~~

src/lib/validation/schedulingValidation.ts:356:7 - error TS18046: 'constraints' is of type 'unknown'.

356   if (constraints.targetUtilization < SCHEDULING_CONSTANTS.MIN_UTILIZATION_RATE ||
          ~~~~~~~~~~~

src/lib/validation/schedulingValidation.ts:357:7 - error TS18046: 'constraints' is of type 'unknown'.

357       constraints.targetUtilization > SCHEDULING_CONSTANTS.MAX_UTILIZATION_RATE) {
          ~~~~~~~~~~~

src/lib/validation/schedulingValidation.ts:361:7 - error TS18046: 'constraints' is of type 'unknown'.

361   if (constraints.maxConsecutiveDays > SCHEDULING_CONSTANTS.MAX_CONSECUTIVE_DAYS) {
          ~~~~~~~~~~~

src/lib/validation/schedulingValidation.ts:365:7 - error TS18046: 'constraints' is of type 'unknown'.

365   if (constraints.minRestPeriod < SCHEDULING_CONSTANTS.MIN_REST_PERIOD) {
          ~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:5:3 - error TS2305: Module '"@/types"' has no exported member 'AuthResponse'.

5   AuthResponse,
    ~~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:6:3 - error TS2305: Module '"@/types"' has no exported member 'RegisterStep1FormData'.

6   RegisterStep1FormData,
    ~~~~~~~~~~~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:7:3 - error TS2305: Module '"@/types"' has no exported member 'RegisterStep2FormData'.

7   RegisterStep2FormData,
    ~~~~~~~~~~~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:8:3 - error TS2305: Module '"@/types"' has no exported member 'RegisterStep3FormData'.

8   RegisterStep3FormData,
    ~~~~~~~~~~~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:9:3 - error TS2305: Module '"@/types"' has no exported member 'RecoverPasswordStep1FormData'.

9   RecoverPasswordStep1FormData,
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:10:3 - error TS2305: Module '"@/types"' has no exported member 'RecoverPasswordStep2FormData'.

10   RecoverPasswordStep2FormData,
     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:11:3 - error TS2305: Module '"@/types"' has no exported member 'RecoverPasswordStep3FormData'.

11   RecoverPasswordStep3FormData,
     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:12:3 - error TS2305: Module '"@/types"' has no exported member 'ActivateAccountFormData'.

12   ActivateAccountFormData,
     ~~~~~~~~~~~~~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:13:3 - error TS2305: Module '"@/types"' has no exported member 'ForgotPasswordFormData'.

13   ForgotPasswordFormData,
     ~~~~~~~~~~~~~~~~~~~~~~

src/services/auth/unifiedAuthService.ts:306:24 - error TS2551: Property 'getToken' does not exist on type 'ApiClient'. Did you mean 'setToken'?

306     return !!apiClient.getToken();
                           ~~~~~~~~

  src/services/api/client.ts:11:3
    11   setToken(token: string) {
         ~~~~~~~~
    'setToken' is declared here.

src/services/auth/unifiedAuthService.ts:310:22 - error TS2551: Property 'getToken' does not exist on type 'ApiClient'. Did you mean 'setToken'?

310     return apiClient.getToken();
                         ~~~~~~~~

  src/services/api/client.ts:11:3
    11   setToken(token: string) {
         ~~~~~~~~
    'setToken' is declared here.

src/services/business/accessControlService.ts:132:38 - error TS2554: Expected 2 arguments, but got 1.

132     const response = await apiClient.patch<{ message: string }>(`/property-passes/${passId}/revoke`);
                                         ~~~~~

  src/services/api/client.ts:66:36
    66   async patch<T>(endpoint: string, data: unknown): Promise<ApiResponse<T>> {
                                          ~~~~~~~~~~~~~
    An argument for 'data' was not provided.

src/services/business/accessControlService.ts:182:48 - error TS2554: Expected 1 arguments, but got 2.

182     }>(`/access-points/${accessPointId}/logs`, { params: filters });
                                                   ~~~~~~~~~~~~~~~~~~~

src/services/business/blockService.ts:2:17 - error TS2305: Module '"@/types/business"' has no exported member 'BlockFormData'.

2 import { Block, BlockFormData } from '@/types/business';
                  ~~~~~~~~~~~~~

src/services/business/blockService.ts:41:57 - error TS2339: Property 'type' does not exist on type 'Block'.

41   async getBlocksByType(propertyId: string, type: Block["type"]): Promise<{
                                                           ~~~~~~

src/services/business/schedulingService.ts:125:7 - error TS2719: Type 'ScheduleConflict[]' is not assignable to type 'ScheduleConflict[]'. Two different types with this name exist, but they are unrelated.
  Type 'ScheduleConflict' is missing the following properties from type 'ScheduleConflict': id, shiftId, date, description

125       return conflicts;
          ~~~~~~

src/services/business/schedulingService.ts:154:15 - error TS2339: Property 'startDate' does not exist on type 'unknown'.

154       const { startDate, endDate } = parameters;
                  ~~~~~~~~~

src/services/business/schedulingService.ts:154:26 - error TS2339: Property 'endDate' does not exist on type 'unknown'.

154       const { startDate, endDate } = parameters;
                             ~~~~~~~

src/services/business/schedulingService.ts:155:51 - error TS2345: Argument of type 'unknown' is not assignable to parameter of type '{ workerId: string; shiftId: string; startTime?: string | undefined; endTime?: string | undefined; }'.

155       const schedules = generateRecurringSchedule(template, startDate, endDate);
                                                      ~~~~~~~~

src/services/business/schedulingService.ts:277:9 - error TS2353: Object literal may only specify known properties, and 'approvedBy' does not exist in type 'WorkerSchedule'.

277         approvedBy: approverId,
            ~~~~~~~~~~

src/services/business/schedulingService.ts:374:13 - error TS2353: Object literal may only specify known properties, and 'timeOffReason' does not exist in type 'WorkerSchedule'.

374             timeOffReason: reason,
                ~~~~~~~~~~~~~

src/services/business/workerService.ts:386:63 - error TS2339: Property 'utilizationByWorker' does not exist on type '{ averagePerformanceScore: number; topPerformers: Worker[]; underPerformers: Worker[]; performanceDistribution: { range: string; count: number; percentage: number; }[]; }'.  

386       const workerPerformance = (analytics.data?.performance?.utilizationByWorker as Array<{ workerId: string; workerName: string; utilizationRate: number; hoursWorked: number }> | undefined)?.find(
                                                                  ~~~~~~~~~~~~~~~~~~~

src/services/business/workerService.ts:390:7 - error TS2322: Type '{ workerId: string; workerName: string; utilizationRate: number; hoursWorked: number; } | null' is not assignable to type 'WorkerPerformance | null'.
  Type '{ workerId: string; workerName: string; utilizationRate: number; hoursWorked: number; }' is missing the following properties from type 'WorkerPerformance': completionRate, attendanceRate, averageHours, totalShifts, and 3 more.

390       return workerPerformance || null;
          ~~~~~~

src/services/rbac/rbacService.ts:40:9 - error TS2322: Type 'Date' is not assignable to type 'number'.

40         timeLimit: new Date('2024-12-31'),
           ~~~~~~~~~

  src/types/rbac/unifiedRBAC.ts:53:3
    53   timeLimit?: number; // Time limit in seconds
         ~~~~~~~~~
    The expected type comes from property 'timeLimit' which is declared here on type 'RBACPermission'

src/services/rbac/rbacService.ts:55:9 - error TS2322: Type 'Date' is not assignable to type 'number'.

55         timeLimit: new Date('2024-12-31'),
           ~~~~~~~~~

  src/types/rbac/unifiedRBAC.ts:53:3
    53   timeLimit?: number; // Time limit in seconds
         ~~~~~~~~~
    The expected type comes from property 'timeLimit' which is declared here on type 'RBACPermission'

src/services/rbac/rbacService.ts:82:9 - error TS2322: Type 'Date' is not assignable to type 'number'.

82         timeLimit: new Date('2024-12-31'),
           ~~~~~~~~~

  src/types/rbac/unifiedRBAC.ts:53:3
    53   timeLimit?: number; // Time limit in seconds
         ~~~~~~~~~
    The expected type comes from property 'timeLimit' which is declared here on type 'RBACPermission'

src/services/rbac/rbacService.ts:97:9 - error TS2322: Type 'Date' is not assignable to type 'number'.

97         timeLimit: new Date('2024-12-31'),
           ~~~~~~~~~

  src/types/rbac/unifiedRBAC.ts:53:3
    53   timeLimit?: number; // Time limit in seconds
         ~~~~~~~~~
    The expected type comes from property 'timeLimit' which is declared here on type 'RBACPermission'

src/services/settings/settingsService.ts:94:7 - error TS2345: Argument of type '"write"' is not assignable to parameter of type 'ExtendedPermissionAction'.

94       'write',
         ~~~~~~~

src/services/settings/settingsService.ts:137:7 - error TS2345: Argument of type '"write"' is not assignable to parameter of type 'ExtendedPermissionAction'.

137       'write',
          ~~~~~~~

src/services/settings/settingsService.ts:343:23 - error TS2322: Type '"company_profile"' is not assignable to type 'PermissionResource'.

343       case 'company': return 'company_profile';
                          ~~~~~~

src/services/settings/settingsService.ts:344:24 - error TS2322: Type '"security_settings"' is not assignable to type 'PermissionResource'.

344       case 'security': return 'security_settings';
                           ~~~~~~

src/services/settings/settingsService.ts:345:31 - error TS2322: Type '"user_management"' is not assignable to type 'PermissionResource'.

345       case 'user_management': return 'user_management';
                                  ~~~~~~

src/services/settings/settingsService.ts:346:31 - error TS2322: Type '"role_management"' is not assignable to type 'PermissionResource'.

346       case 'role_management': return 'role_management';
                                  ~~~~~~

src/services/settings/settingsService.ts:347:26 - error TS2322: Type '"audit_logs"' is not assignable to type 'PermissionResource'.

347       case 'audit_logs': return 'audit_logs';
                             ~~~~~~

src/services/settings/settingsService.ts:349:25 - error TS2322: Type '"workflows"' is not assignable to type 'PermissionResource'.

349       case 'workflows': return 'workflows';
                            ~~~~~~

src/services/settings/settingsService.ts:350:26 - error TS2322: Type '"compliance"' is not assignable to type 'PermissionResource'.

350       case 'compliance': return 'compliance';
                             ~~~~~~

src/services/settings/settingsService.ts:351:12 - error TS2678: Type '"billing"' is not comparable to type 'SettingsCategory | undefined'.

351       case 'billing': return 'billing' as PermissionResource;
               ~~~~~~~~~

src/services/settings/settingsService.ts:352:20 - error TS2322: Type '"data_management"' is not assignable to type 'PermissionResource'.

352       case 'data': return 'data_management';
                       ~~~~~~

src/services/settings/settingsService.ts:353:29 - error TS2322: Type '"notification_settings"' is not assignable to type 'PermissionResource'.

353       case 'notifications': return 'notification_settings';
                                ~~~~~~

src/services/settings/settingsService.ts:354:24 - error TS2322: Type '"regional_settings"' is not assignable to type 'PermissionResource'.

354       case 'regional': return 'regional_settings';
                           ~~~~~~

src/services/settings/settingsService.ts:355:21 - error TS2322: Type '"theme_settings"' is not assignable to type 'PermissionResource'.

355       case 'theme': return 'theme_settings';
                        ~~~~~~

src/services/settings/settingsService.ts:356:24 - error TS2322: Type '"print_settings"' is not assignable to type 'PermissionResource'.

356       case 'printing': return 'print_settings';
                           ~~~~~~

src/services/settings/settingsService.ts:357:21 - error TS2322: Type '"email_settings"' is not assignable to type 'PermissionResource'.

357       case 'email': return 'email_settings';
                        ~~~~~~

src/services/settings/settingsService.ts:358:24 - error TS2322: Type '"payment_settings"' is not assignable to type 'PermissionResource'.

358       case 'payments': return 'payment_settings';
                           ~~~~~~

src/services/settings/settingsService.ts:359:23 - error TS2322: Type '"report_settings"' is not assignable to type 'PermissionResource'.

359       case 'reports': return 'report_settings';
                          ~~~~~~

src/services/settings/settingsService.ts:360:20 - error TS2322: Type '"help_settings"' is not assignable to type 'PermissionResource'.

360       case 'help': return 'help_settings';
                       ~~~~~~

src/services/settings/settingsService.ts:361:24 - error TS2322: Type '"journal_settings"' is not assignable to type 'PermissionResource'.

361       case 'journals': return 'journal_settings';
                           ~~~~~~

src/services/subscription/analyticsService.ts:147:29 - error TS2844: Type of instance member variable 'apiClient' cannot reference identifier 'apiClient' declared in the constructor.

147   private apiClient: typeof apiClient;
                                ~~~~~~~~~

src/services/subscription/analyticsService.ts:149:15 - error TS2502: 'apiClient' is referenced directly or indirectly in its own type annotation.

149   constructor(apiClient: typeof apiClient) {
                  ~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/services/subscription/enhancedSubscriptionService.ts:14:29 - error TS2844: Type of instance member variable 'apiClient' cannot reference identifier 'apiClient' declared in the constructor.  

14   private apiClient: typeof apiClient;
                               ~~~~~~~~~

src/services/subscription/enhancedSubscriptionService.ts:16:15 - error TS2502: 'apiClient' is referenced directly or indirectly in its own type annotation.

16   constructor(apiClient: typeof apiClient) {
                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/services/subscription/invoiceService.ts:31:29 - error TS2844: Type of instance member variable 'apiClient' cannot reference identifier 'apiClient' declared in the constructor.

31   private apiClient: typeof apiClient;
                               ~~~~~~~~~

src/services/subscription/invoiceService.ts:33:15 - error TS2502: 'apiClient' is referenced directly or indirectly in its own type annotation.

33   constructor(apiClient: typeof apiClient) {
                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/services/subscription/notificationService.ts:51:29 - error TS2844: Type of instance member variable 'apiClient' cannot reference identifier 'apiClient' declared in the constructor.

51   private apiClient: typeof apiClient;
                               ~~~~~~~~~

src/services/subscription/notificationService.ts:53:15 - error TS2502: 'apiClient' is referenced directly or indirectly in its own type annotation.

53   constructor(apiClient: typeof apiClient) {
                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/services/subscription/paymentProcessingService.ts:22:29 - error TS2844: Type of instance member variable 'apiClient' cannot reference identifier 'apiClient' declared in the constructor.     

22   private apiClient: typeof apiClient;
                               ~~~~~~~~~

src/services/subscription/paymentProcessingService.ts:24:15 - error TS2502: 'apiClient' is referenced directly or indirectly in its own type annotation.

24   constructor(apiClient: typeof apiClient) {
                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/services/subscription/subscriptionWorkflowService.ts:25:29 - error TS2844: Type of instance member variable 'apiClient' cannot reference identifier 'apiClient' declared in the constructor.  

25   private apiClient: typeof apiClient;
                               ~~~~~~~~~

src/services/subscription/subscriptionWorkflowService.ts:30:15 - error TS2502: 'apiClient' is referenced directly or indirectly in its own type annotation.

30   constructor(apiClient: typeof apiClient) {
                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/services/subscription/subscriptionWorkflowService.ts:455:13 - error TS2304: Cannot find name 'SubscriptionLimits'.

455     limits: SubscriptionLimits
                ~~~~~~~~~~~~~~~~~~

src/services/subscription/subscriptionWorkflowService.ts:461:21 - error TS18046: 'limit' is of type 'unknown'.

461       if (current > limit) {
                        ~~~~~

src/services/subscription/subscriptionWorkflowService.ts:462:35 - error TS18046: 'limit' is of type 'unknown'.

462         overages[key] = current - limit;
                                      ~~~~~

src/services/subscription/subscriptionWorkflowService.ts:471:13 - error TS2304: Cannot find name 'SubscriptionLimits'.

471     limits: SubscriptionLimits
                ~~~~~~~~~~~~~~~~~~

src/services/subscription/subscriptionWorkflowService.ts:477:48 - error TS18046: 'limit' is of type 'unknown'.

477       const percentage = Math.round((current / limit) * 100);
                                                   ~~~~~

src/store/documentationStore.ts:169:28 - error TS2352: Conversion of type 'SearchResult' to type 'DocumentationDocument[]' may be a mistake because neither type sufficiently overlaps with the other. If this was intentional, convert the expression to 'unknown' first.
  Type 'SearchResult' is missing the following properties from type 'DocumentationDocument[]': length, pop, push, concat, and 35 more.

169           set({ documents: searchResult as DocumentationDocument[], isLoading: false });     
                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/store/slices/settings/settingsSlice.ts:12:3 - error TS2305: Module '"@/types/rbac/unifiedRBAC"' has no exported member 'SettingsAccessControl'.

12   SettingsAccessControl
     ~~~~~~~~~~~~~~~~~~~~~

src/store/slices/settings/settingsSlice.ts:326:35 - error TS2339: Property 'subscriptionTier' does not exist on type 'string'.

326       setting.requiredPermission?.subscriptionTier === filters.subscriptionTier
                                      ~~~~~~~~~~~~~~~~

src/store/slices/settings/settingsSlice.ts:361:37 - error TS2339: Property 'subscriptionTier' does not exist on type 'string'.

361         setting.requiredPermission?.subscriptionTier === filters.subscriptionTier
                                        ~~~~~~~~~~~~~~~~

src/store/unified/index.ts:209:10 - error TS2304: Cannot find name 'createUnifiedStateManager'.  

209   return createUnifiedStateManager(config);
             ~~~~~~~~~~~~~~~~~~~~~~~~~

src/store/unified/index.ts:222:10 - error TS2304: Cannot find name 'createUnifiedZustandStore'.  

222   return createUnifiedZustandStore(config);
             ~~~~~~~~~~~~~~~~~~~~~~~~~

src/store/unified/index.ts:234:10 - error TS2304: Cannot find name 'createUnifiedReduxSlice'.    

234   return createUnifiedReduxSlice(config);
             ~~~~~~~~~~~~~~~~~~~~~~~

src/store/unified/unifiedSlices/documentationSlice.ts:19:46 - error TS1016: A required parameter cannot follow an optional parameter.

19   async (params?: DocumentationSearchParams, { rejectWithValue }) => {
                                                ~~~~~~~~~~~~~~~~~~~

src/store/unified/unifiedSlices/documentationSlice.ts:34:46 - error TS1016: A required parameter cannot follow an optional parameter.

34   async (params?: DocumentationSearchParams, { rejectWithValue }) => {
                                                ~~~~~~~~~~~~~~~~~~~

src/store/unified/unifiedSlices/documentationSlice.ts:176:5 - error TS2322: Type '""' is not assignable to type '"draft" | "published" | "archived" | undefined'.

176     status: '',
        ~~~~~~

  src/types/documentation/unifiedDocumentation.ts:141:3
    141   status?: 'draft' | 'published' | 'archived';
          ~~~~~~
    The expected type comes from property 'status' which is declared here on type 'DocumentationSearchParams'

src/store/unified/unifiedSlices/settingsSlice.ts:13:39 - error TS1016: A required parameter cannot follow an optional parameter.

13   async (category?: SettingsCategory, { rejectWithValue }) => {
                                         ~~~~~~~~~~~~~~~~~~~

src/store/unified/unifiedSlices/vehicleSlice.ts:41:36 - error TS1016: A required parameter cannot follow an optional parameter.

41   async (filters?: VehicleFilters, { rejectWithValue }) => {
                                      ~~~~~~~~~~~~~~~~~~~

src/store/unified/unifiedStateManager.ts:88:3 - error TS2322: Type '() => { state: T; reset: unknown; setState: unknown; subscribe: { (listener: (selectedState: T, previousSelectedState: T) => void): () => void; <U>(selector: (state: T) => U, listener: (selectedState: U, previousSelectedState: U) => void, options?: { ...; } | undefined): () => void; }; }' is not assignable to type '() => ZustandStoreReturn<T>'.
  Call signature return types '{ state: T; reset: unknown; setState: unknown; subscribe: { (listener: (selectedState: T, previousSelectedState: T) => void): () => void; <U>(selector: (state: T) => U, listener: (selectedState: U, previousSelectedState: U) => void, options?: { ...; } | undefined): () => void; }; }' and 'ZustandStoreReturn<T>' are incompatible.
    The types of 'reset' are incompatible between these types.
      Type 'unknown' is not assignable to type '() => void'.

88   return () => {
     ~~~~~~

src/store/unified/unifiedStateManager.ts:116:5 - error TS2322: Type 'Record<string, (state: T, action: { payload: unknown; type: string; }) => void>' is not assignable to type 'ValidateSliceCaseReducers<T, SliceCaseReducers<T>> | ((creators: ReducerCreators<T>) => SliceCaseReducers<T>)'.   

116     reducers: config.reducers,
        ~~~~~~~~

  node_modules/@reduxjs/toolkit/dist/index.d.mts:1606:5
    1606     reducers: ValidateSliceCaseReducers<State, CR> | ((creators: ReducerCreators<State>) => CR);
             ~~~~~~~~
    The expected type comes from property 'reducers' which is declared here on type 'CreateSliceOptions<T, SliceCaseReducers<T>, string, string, SliceSelectors<T>>'

src/store/unified/unifiedStateManager.ts:117:5 - error TS2322: Type 'Record<string, (state: T, action: unknown) => void> | undefined' is not assignable to type '((builder: ActionReducerMapBuilder<T>) => void) | undefined'.
  Type 'Record<string, (state: T, action: unknown) => void>' is not assignable to type '(builder: ActionReducerMapBuilder<T>) => void'.
    Type 'Record<string, (state: T, action: unknown) => void>' provides no match for the signature '(builder: ActionReducerMapBuilder<T>): void'.

117     extraReducers: config.extraReducers,
        ~~~~~~~~~~~~~

  node_modules/@reduxjs/toolkit/dist/index.d.mts:1649:5
    1649     extraReducers?: (builder: ActionReducerMapBuilder<State>) => void;
             ~~~~~~~~~~~~~
    The expected type comes from property 'extraReducers' which is declared here on type 'CreateSliceOptions<T, SliceCaseReducers<T>, string, string, SliceSelectors<T>>'

src/store/unified/unifiedStateManager.ts:121:67 - error TS2304: Cannot find name '_any'.

121 export function createUnifiedReduxStore(_reducers: Record<string, _any>, _middleware: unknown[] = []) {
                                                                      ~~~~

src/store/unified/unifiedStateManager.ts:124:5 - error TS2322: Type '(getDefaultMiddleware: GetDefaultMiddleware<{ [x: string]: unknown; }>) => Tuple<[ThunkMiddleware<{ [x: string]: unknown; }, UnknownAction>, ...unknown[]]>' is not assignable to type '(getDefaultMiddleware: GetDefaultMiddleware<{ [x: string]: unknown; }>) => Tuple<Middlewares<{ [x: string]: unknown; }>>'.
  Type 'Tuple<[ThunkMiddleware<{ [x: string]: unknown; }, UnknownAction>, ...unknown[]]>' is not assignable to type 'Tuple<Middlewares<{ [x: string]: unknown; }>>'.
    Type '[ThunkMiddleware<{ [x: string]: unknown; }, UnknownAction>, ...unknown[]]' is not assignable to type 'Middlewares<{ [x: string]: unknown; }>'.
      Type 'unknown' is not assignable to type 'Middleware<{}, { [x: string]: unknown; }, Dispatch<UnknownAction>>'.

124     middleware: (getDefaultMiddleware) =>
        ~~~~~~~~~~

  node_modules/@reduxjs/toolkit/dist/index.d.mts:546:5
    546     middleware?: (getDefaultMiddleware: GetDefaultMiddleware<S>) => M;
            ~~~~~~~~~~
    The expected type comes from property 'middleware' which is declared here on type 'ConfigureStoreOptions<{ [x: string]: unknown; }, any, Tuple<Middlewares<{ [x: string]: unknown; }>>, Tuple<[StoreEnhancer<{ dispatch: {}; }>, StoreEnhancer]>, Partial<...>>'

src/store/unified/unifiedStateManager.ts:177:7 - error TS2322: Type '(state: T, action: { payload: Partial<T>; type: string; }) => T & Partial<T>' is not assignable to type '(state: T, action: { payload: unknown; type: string; }) => void'.
  Types of parameters 'action' and 'action' are incompatible.
    Type '{ payload: unknown; type: string; }' is not assignable to type '{ payload: Partial<T>; type: string; }'.
      Types of property 'payload' are incompatible.
        Type 'unknown' is not assignable to type 'Partial<T>'.

177       setState: (state, action: PayloadAction<Partial<T>>) => ({
          ~~~~~~~~

src/store/unified/unifiedStateManager.ts:194:56 - error TS18046: 'state' is of type 'unknown'.   

194     const reduxState = useSelector((state: unknown) => state[config.name]);
                                                           ~~~~~

src/store/unified/unifiedStateManager.ts:216:3 - error TS2322: Type '() => { zustand: ZustandStoreReturn<T>; redux: { state: any; dispatch: Dispatch<UnknownAction>; useSelector: (selector: (state: T) => unknown) => unknown; }; state: T; setState: (partial: Partial<...>) => void; reset: () => void; dispatch: Dispatch<...>; }' is not assignable to type 'UnifiedStateManager<T>'.

216   return useUnifiedStore;
      ~~~~~~

src/types/auth/index.ts:3:1 - error TS2308: Module './unifiedUser' has already exported a member named 'UserFeatureAccess'. Consider explicitly re-exporting to resolve the ambiguity.

3 export * from './feature';
  ~~~~~~~~~~~~~~~~~~~~~~~~~~

src/types/business/index.ts:8:1 - error TS2308: Module './property' has already exported a member named 'Unit'. Consider explicitly re-exporting to resolve the ambiguity.

8 export * from './unit';
  ~~~~~~~~~~~~~~~~~~~~~~~

src/types/index.ts:18:1 - error TS2308: Module './auth/unifiedUser' has already exported a member named 'UserSeatsFormData'. Consider explicitly re-exporting to resolve the ambiguity.

18 export * from './subscription';
   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/types/index.ts:18:1 - error TS2308: Module './business' has already exported a member named 'NotificationSettings'. Consider explicitly re-exporting to resolve the ambiguity.

18 export * from './subscription';
   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/types/index.ts:18:1 - error TS2308: Module './business' has already exported a member named 'SecuritySettings'. Consider explicitly re-exporting to resolve the ambiguity.

18 export * from './subscription';
   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/types/index.ts:24:1 - error TS2308: Module './documentation/unifiedDocumentation' has already exported a member named 'ApiResponse'. Consider explicitly re-exporting to resolve the ambiguity.

24 export * from './api';
   ~~~~~~~~~~~~~~~~~~~~~~

src/types/index.ts:30:1 - error TS2308: Module './auth/unifiedUser' has already exported a member named 'UserRoleAssignment'. Consider explicitly re-exporting to resolve the ambiguity.

30 export * from './rbac/unifiedRBAC';
   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/types/settings/settings.ts:204:55 - error TS2677: A type predicate's type must be assignable to its parameter's type.
  Type 'string | undefined' is not assignable to type 'string'.
    Type 'undefined' is not assignable to type 'string'.

204 export function isAuditLevel(value: string): value is Settings['auditLevel'] {
                                                          ~~~~~~~~~~~~~~~~~~~~~~

src/types/settings/settings.ts:205:47 - error TS2345: Argument of type '"basic" | "none" | "detailed" | undefined' is not assignable to parameter of type '"basic" | "none" | "detailed"'.        
  Type 'undefined' is not assignable to type '"basic" | "none" | "detailed"'.

205   return Object.values(AUDIT_LEVELS).includes(value as Settings['auditLevel']) && value !== undefined;
                                                  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/types/settings/settings.ts:208:60 - error TS2677: A type predicate's type must be assignable to its parameter's type.
  Type 'string | undefined' is not assignable to type 'string'.
    Type 'undefined' is not assignable to type 'string'.

208 export function isEncryptionLevel(value: string): value is Settings['encryptionLevel'] {     
                                                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~       

src/types/settings/settings.ts:209:52 - error TS2345: Argument of type '"high" | "standard" | "basic" | undefined' is not assignable to parameter of type '"high" | "standard" | "basic"'.        
  Type 'undefined' is not assignable to type '"high" | "standard" | "basic"'.

209   return Object.values(ENCRYPTION_LEVELS).includes(value as Settings['encryptionLevel']) && value !== undefined;
                                                       ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~      

src/types/state/zustand-property.ts:2:33 - error TS2459: Module '"@/types/business/property"' declares 'Tenant' locally, but it is not exported.

2 import { Property, Unit, Block, Tenant, ParkingSpace } from "@/types/business/property";       
                                  ~~~~~~

  src/types/business/property.ts:2:10
    2 import { Tenant } from './tenant';
               ~~~~~~
    'Tenant' is declared here.

src/types/subscription/index.ts:283:1 - error TS2308: Module './billing' has already exported a member named 'BillingAddress'. Consider explicitly re-exporting to resolve the ambiguity.

283 export * from './enhanced-plan';
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/types/subscription/index.ts:283:1 - error TS2308: Module './billing' has already exported a member named 'PaymentMethod'. Consider explicitly re-exporting to resolve the ambiguity.

283 export * from './enhanced-plan';
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/types/subscription/index.ts:283:1 - error TS2308: Module './plan' has already exported a member named 'SubscriptionUsage'. Consider explicitly re-exporting to resolve the ambiguity.

283 export * from './enhanced-plan';
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/utils/blockUtils.ts:12:17 - error TS2339: Property 'searchQuery' does not exist on type 'BlockFilters'.

12     if (filters.searchQuery) {
                   ~~~~~~~~~~~

src/utils/blockUtils.ts:13:35 - error TS2339: Property 'searchQuery' does not exist on type 'BlockFilters'.

13       const searchLower = filters.searchQuery.toLowerCase();
                                     ~~~~~~~~~~~

src/utils/blockUtils.ts:22:17 - error TS2339: Property 'statusFilter' does not exist on type 'BlockFilters'.

22     if (filters.statusFilter && filters.statusFilter !== "all") {
                   ~~~~~~~~~~~~

src/utils/blockUtils.ts:22:41 - error TS2339: Property 'statusFilter' does not exist on type 'BlockFilters'.

22     if (filters.statusFilter && filters.statusFilter !== "all") {
                                           ~~~~~~~~~~~~

src/utils/blockUtils.ts:23:36 - error TS2339: Property 'statusFilter' does not exist on type 'BlockFilters'.

23       if (block.status !== filters.statusFilter) return false;
                                      ~~~~~~~~~~~~

src/utils/blockUtils.ts:27:17 - error TS2339: Property 'floorLevelFilter' does not exist on type 'BlockFilters'.

27     if (filters.floorLevelFilter !== undefined) {
                   ~~~~~~~~~~~~~~~~

src/utils/blockUtils.ts:28:40 - error TS2339: Property 'floorLevelFilter' does not exist on type 'BlockFilters'.

28       if (block.floorLevel !== filters.floorLevelFilter) return false;
                                          ~~~~~~~~~~~~~~~~

src/utils/blockUtils.ts:73:42 - error TS2367: This comparison appears to be unintentional because the types 'Status' and '"Under maintenance"' have no overlap.

73   const maintenance = blocks.filter(b => b.status === "Under maintenance").length;
                                            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

src/utils/rbac/roleUtils.ts:29:56 - error TS2345: Argument of type 'string[]' is not assignable to parameter of type 'Record<string, unknown>[]'.
  Type 'string' is not assignable to type 'Record<string, unknown>'.

29   const permissionConflicts = checkPermissionConflicts(role.permissions);
                                                          ~~~~~~~~~~~~~~~~

src/utils/subscription/performanceUtils.ts:321:5 - error TS2322: Type 'unknown' is not assignable to type 'ReturnType<T>'.

321     return result;
        ~~~~~~

src/utils/subscription/performanceUtils.ts:441:5 - error TS2322: Type 'unknown' is not assignable to type 'ReturnType<T>'.

441     return result;
        ~~~~~~

src/utils/subscription/performanceUtils.ts:446:47 - error TS2686: 'React' refers to a UMD global, but the current file is a module. Consider adding an import instead.

446   const [debouncedValue, setDebouncedValue] = React.useState<T>(value);
                                                  ~~~~~

src/utils/subscription/performanceUtils.ts:462:47 - error TS2686: 'React' refers to a UMD global, but the current file is a module. Consider adding an import instead.

462   const [throttledValue, setThrottledValue] = React.useState<T>(value);
                                                  ~~~~~


Found 818 errors in 97 files.

Errors  Files
     6  src/__tests__/auth/auth-context-unified.test.tsx:48
    14  src/__tests__/rbac/auditUtils.test.ts:10
    17  src/__tests__/rbac/integration.test.ts:1
    22  src/__tests__/rbac/PermissionGate.test.tsx:27
    38  src/__tests__/rbac/PermissionMatrix.test.tsx:82
     8  src/__tests__/rbac/permissionUtils.test.ts:1
    39  src/__tests__/rbac/RoleManager.test.tsx:68
    24  src/__tests__/rbac/roleUtils.test.ts:24
     6  src/__tests__/rbac/testRunner.ts:1
    15  src/__tests__/subscription/BillingDashboard.test.tsx:177
    10  src/__tests__/subscription/enhancedSubscriptionService.test.ts:178
    19  src/__tests__/subscription/integration.test.ts:149
     2  src/__tests__/utils/propertyManagement.test.ts:5
     2  src/__tests__/vms/index.ts:3
    11  src/__tests__/vms/utils/testHelpers.tsx:128
     2  src/__tests__/vms/VMSManagement.test.tsx:57
     6  src/__tests__/workers/schedulingService.test.ts:605
    10  src/__tests__/workers/schedulingUtils.test.ts:260
    12  src/__tests__/workers/workerStore.test.ts:169
     1  src/app/workspace/property-management/[propertyId]/parking/page.tsx:160
    12  src/app/workspace/property-management/tenants/page.tsx:282
     2  src/app/workspace/settings/manage-plan/page.tsx:118
    12  src/app/workspace/users/add/page.tsx:81
    17  src/app/workspace/vms/passes/page.tsx:266
     3  src/app/workspace/vms/settings/page.tsx:14
    16  src/app/workspace/vms/visitors/page.tsx:192
    18  src/app/workspace/workers/addworker/page.tsx:267
     9  src/app/workspace/workers/schedules/calendar/[id]/page.tsx:39
     7  src/app/workspace/workers/schedules/components/WorkerAssignmentDialog.tsx:41
    45  src/app/workspace/workers/schedules/page.tsx:79
    32  src/app/workspace/workers/shifts/page.tsx:485
     1  src/components/error/PropertyErrorBoundary.tsx:2
    15  src/components/index.ts:2
     3  src/components/navigation/management-sidebar.tsx:295
     2  src/components/patrol/GPSTracker.tsx:94
     2  src/components/rbac/index.ts:2
     7  src/components/rbac/PermissionMatrix.tsx:73
    18  src/components/rbac/RBACExampleUsage.tsx:65
     6  src/components/rbac/RoleManager.tsx:292
     1  src/components/settings/SettingsCard.tsx:6
    42  src/components/settings/SettingsForm.tsx:38
    10  src/components/subscription/AnalyticsDashboard.tsx:8
     2  src/components/subscription/BillingDashboard.tsx:35
     3  src/components/subscription/PerformanceMonitor.tsx:32
     9  src/components/ui/form/form-field.tsx:8
     1  src/components/ui/form/form-label.tsx:16
     1  src/components/ui/loading/PropertyLoadingSkeleton.tsx:1
     4  src/components/ui/loading/VMSLoadingStates.tsx:6
     4  src/components/user-management/UserList.tsx:231
     3  src/context/auth-context-unified.tsx:7
     1  src/context/vms-context.tsx:4
     1  src/hooks/forms/unifiedFormHook.ts:39
     2  src/hooks/stores/unifiedStoreHook.ts:35
    14  src/hooks/stores/useWorkerStore.ts:184
    14  src/hooks/use-blocks.ts:4
     1  src/hooks/use-rbac/index.ts:10
     1  src/hooks/use-rbac/useAudit.ts:131
     4  src/hooks/use-rbac/useRBAC.ts:54
    15  src/hooks/use-rbac/useRoleManagement.ts:150
    10  src/hooks/use-residents.ts:55
    16  src/hooks/use-settings/useSettings.ts:16
    16  src/hooks/use-subscription/useWorkflowManagement.ts:4
    12  src/hooks/use-units.ts:86
     2  src/hooks/utils/unifiedUtilityHook.ts:376
     5  src/hooks/vms/index.ts:3
    11  src/hooks/vms/useVMSManagement.ts:48
     2  src/hooks/workers/useScheduling.ts:295
     8  src/lib/validation/schedulingValidation.ts:129
    11  src/services/auth/unifiedAuthService.ts:5
     2  src/services/business/accessControlService.ts:132
     2  src/services/business/blockService.ts:2
     6  src/services/business/schedulingService.ts:125
     2  src/services/business/workerService.ts:386
     4  src/services/rbac/rbacService.ts:40
    20  src/services/settings/settingsService.ts:94
     2  src/services/subscription/analyticsService.ts:147
     2  src/services/subscription/enhancedSubscriptionService.ts:14
     2  src/services/subscription/invoiceService.ts:31
     2  src/services/subscription/notificationService.ts:51
     2  src/services/subscription/paymentProcessingService.ts:22
     7  src/services/subscription/subscriptionWorkflowService.ts:25
     1  src/store/documentationStore.ts:169
     3  src/store/slices/settings/settingsSlice.ts:12
     3  src/store/unified/index.ts:209
     3  src/store/unified/unifiedSlices/documentationSlice.ts:19
     1  src/store/unified/unifiedSlices/settingsSlice.ts:13
     1  src/store/unified/unifiedSlices/vehicleSlice.ts:41
     8  src/store/unified/unifiedStateManager.ts:88
     1  src/types/auth/index.ts:3
     1  src/types/business/index.ts:8
     5  src/types/index.ts:18
     4  src/types/settings/settings.ts:204
     1  src/types/state/zustand-property.ts:2
     3  src/types/subscription/index.ts:283
     8  src/utils/blockUtils.ts:12
     1  src/utils/rbac/roleUtils.ts:29
     4  src/utils/subscription/performanceUtils.ts:321